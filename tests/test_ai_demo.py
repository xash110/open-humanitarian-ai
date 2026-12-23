import unittest
from unittest.mock import patch
from humanitarian.ai_demo import generate, prompt, main


class ModelDemoTests(unittest.TestCase):
    def test_prompt_is_fixed_and_guarded(self):
        for lang in ("en", "ur"):
            result = prompt(lang)
            self.assertIn("SYNTHETIC", result)
            self.assertIn("do not", result.lower())
            self.assertNotIn("hygiene", result)

    @patch("humanitarian.ai_demo.request_json")
    def test_model_request(self, request):
        request.side_effect = [{"models": [{"name": "model:latest"}]},
                               {"response": "draft\x1b", "done": True}]
        self.assertEqual(generate("model:latest"), "draft")
        self.assertEqual(request.call_args_list[0].args, ("/api/tags",))
        args = request.call_args_list[1].args
        self.assertEqual(args[0], "/api/generate")
        self.assertFalse(args[1]["stream"])
        self.assertIn("SYNTHETIC", args[1]["prompt"])

    @patch("humanitarian.ai_demo.request_json")
    def test_missing_model_not_downloaded(self, request):
        request.return_value = {"models": []}
        with self.assertRaises(ValueError):
            generate("missing:latest")
        request.assert_called_once_with("/api/tags")

    @patch("humanitarian.ai_demo.request_json")
    def test_cloud_model_rejected(self, request):
        with self.assertRaises(ValueError):
            generate("foo-cloud:latest")
        request.assert_not_called()

    @patch("humanitarian.ai_demo.generate")
    def test_confirmation_required(self, generate_mock):
        with self.assertRaises(SystemExit):
            main(["--model", "model:latest"])
        generate_mock.assert_not_called()
