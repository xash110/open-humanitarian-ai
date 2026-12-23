"""Fixed bilingual message drafts; no machine translation or network calls."""
MESSAGES = {
    "feedback": {
        "en": "Your feedback is welcome. You do not need to share personal details here.",
        "ur": "آپ کی رائے خوش آمدید ہے۔ یہاں ذاتی معلومات دینا ضروری نہیں۔",
    },
    "verification": {
        "en": "Please confirm assistance details with your local response team.",
        "ur": "براہ کرم امداد کی تفصیلات اپنی مقامی امدادی ٹیم سے تصدیق کر لیں۔",
    },
}


def message(topic, language="en"):
    try:
        return MESSAGES[topic][language]
    except (KeyError, TypeError):
        raise ValueError("Unknown message topic or language") from None
