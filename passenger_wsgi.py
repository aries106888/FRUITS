"""Passenger WSGI entry point for Alwaysdata.

Point the Alwaysdata site's WSGI file at this file if you deploy the whole
repository, or at backend/passenger_wsgi.py if only the backend is uploaded.
"""
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.join(BASE_DIR, "backend")
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

from app import app as application  # noqa: E402
