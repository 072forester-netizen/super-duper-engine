from ._version import __version__


def greet(name):
    return f"Hello, {name}! (mylib {__version__})"
