import os

APP_NAME = "PaymentGateway"
DEBUG = False

AWS_ACCESS_KEY_ID = os.environ.get("AWS_ACCESS_KEY_ID")
AWS_SECRET_ACCESS_KEY = os.environ.get("AWS_SECRET_ACCESS_KEY")
STRIPE_API_KEY = os.environ.get("STRIPE_API_KEY")
