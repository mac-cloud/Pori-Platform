
#command-line utility for administrative tasks

import os 
import sys


def main():
    #running administrative task
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings.development")
    try:
        from django.core.management import execute_from_command_line

    except ImportError as exc:
        raise ImportError(
        "Could't import Django. Are you sure it's installed and "
        "available on your PYTHONPATH enviroment variable? Did you"
        "forget to activate a virtual environment?"
        ) from exc 
    execute_from_command_line(sys.argv)


if __name__ == "__main__":
 main()










