"""Small, display-independent turtle backend for the isolated lesson worker."""
import sys, types, math, json, inspect

def install_turtle():
    mod = types.ModuleType("turtle")
    events, repeats = [], {}
    x = y = heading = 0
    pen = visible = True
    ink = ""
    width = 2
    namespace = {}

    def number(n):
        if not isinstance(n, (float, int)) or not math.isfinite(n) or abs(n) > 1e7:
            raise ValueError("Нужно конечное число от −10⁷ до 10⁷")
        return float(n)

    def event(action, value=0):
        nonlocal namespace
        if len(events) >= 50000:
            raise ValueError("Больше 50 000 команд. Сократи диапазон или увеличь шаг сетки")
        frame = inspect.currentframe().f_back
        while frame and frame.f_code.co_filename != 'main.py':
            frame = frame.f_back
        line = frame.f_lineno if frame else 0
        if frame:
            namespace = frame.f_globals
        repeats[line] = repeats.get(line, 0) + 1
        events.append([action, line, repeats[line], round(x,8), round(y,8),
                       round(heading % 360,8), pen, visible, ink, width, value])

    def goto(x1, y1=None):
        nonlocal x, y
        if y1 is None:
            x1, y1 = x1
        x, y = number(x1), number(y1)
        event('move')

    def forward(n):
        a = math.radians(heading)
        goto(x + number(n)*math.cos(a), y + n*math.sin(a))

    def left(n):
        nonlocal heading
        heading = (heading + number(n)) % 360
        event('turn', n)

    def lift(down):
        nonlocal pen
        pen = down
        event("pen")

    def show(flag):
        nonlocal visible
        visible = flag
        event("show")

    def color(*args):
        nonlocal ink
        if args:
            ink = str(args[0])[:32]
        return ink

    def dot(size=None, *args):
        nonlocal ink
        previous = ink
        if isinstance(size, str):
            args, size = (size,), None
        color(*args)
        event("dot", min(30,max(1,number(size if size is not None else 5))))
        ink = previous

    def pensize(n=None):
        nonlocal width
        if n is not None:
            width = max(1,min(16,number(n)))
        return width

    def home():
        goto(0,0)
        left(-heading)

    def unsupported(name):
        raise AttributeError("Учебный модуль turtle не поддерживает " + name)
    def noop(*args, **kwargs):
        pass
    def add(names, fn):
        for name in names.split():
            setattr(mod, name, fn)
    add("forward fd",forward)
    add("backward bk back",lambda n: forward(-n))
    add("left lt",left)
    add("right rt",lambda n:left(-n))
    add("goto setpos setposition",goto)
    add("penup pu up",lambda:lift(False))
    add("pendown pd down",lambda:lift(True))
    add("hideturtle ht",lambda:show(False))
    add("showturtle st",lambda:show(True))
    add("setheading seth",lambda n:left(n-heading))
    add("heading",lambda:heading)
    add("home",home)
    add("isdown",lambda:pen)
    add("position pos",lambda:(x,y))
    add("xcor",lambda:x)
    add("ycor",lambda:y)
    add("setx",lambda n:goto(n,y))
    add("sety",lambda n:goto(x,n))
    add("dot",dot)
    add("color pencolor",color)
    add("pensize width",pensize)
    add("speed tracer update screensize setup done mainloop exitonclick delay",noop)
    mod.__all__ = [n for n in vars(mod) if not n.startswith('_')]
    mod.__path__ = []
    mod.__getattr__ = unsupported
    sys.modules["turtle"] = mod

    def export():
        k = namespace.get('k', 1)
        if type(k) not in (int,float) or not 0.0001 <= k <= 100000:
            k = 1
        return json.dumps([k,events],separators=(',',':'),allow_nan=False)
    return export

turtle_trace = install_turtle()
