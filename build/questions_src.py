"""CS 121 quiz bank, based on the instructor's code-along repo
(gsprint23/Python-Data-Science-Crash-Course).

kind="output": the correct option is checked by running the code.
kind="concept": the answer is set by hand.
Run: python3 questions_src.py  -> verifies, writes ../js/questions.js
"""
import io, json, contextlib, sys, os

Q = []

def out(topic, code, options, answer, why):
    Q.append(dict(kind="output", topic=topic, code=code.strip("\n"),
                  prompt="What does this code print?", options=options,
                  answer=answer, why=why))

def concept(topic, prompt, options, answer, why, code=""):
    Q.append(dict(kind="concept", topic=topic, code=code.strip("\n"),
                  prompt=prompt, options=options, answer=answer, why=why))

# ---------- Basics and operators ----------
out("Operators", "print(5 // 2, 5 % 2, 5 / 2)",
    ["2 1 2.5", "2.5 1 2", "2 0 2.5", "3 1 2.5"], 0,
    "// is integer division (2), % is the remainder (1), and / is normal division (2.5).")
out("Operators", "print(2 ** 3 + 4 * 2)",
    ["16", "64", "14", "22"], 0,
    "PEMDAS: exponent first (2 ** 3 = 8), then multiply (4 * 2 = 8), then add: 16.")
out("Operators", "x = 7\nx -= 2\nx *= 3\nprint(x)",
    ["15", "19", "21", "5"], 0,
    "x starts at 7, x -= 2 makes it 5, x *= 3 makes it 15.")
out("Types", 'x = "5"\nprint(3 * x)',
    ["555", "15", "Error", "5 5 5"], 0,
    "x is a string, so * is string repetition, not math. You'd need int(x) to get 15.")
out("Types", 'x = 5.7\nprint(type(x))',
    ["<class 'float'>", "<class 'int'>", "<class 'str'>", "<class 'double'>"], 0,
    "A number with a decimal part is a float. Python has no 'double' type.")
out("Printing", 'print("a", "b", "c", sep="-")',
    ["a-b-c", "a b c", "abc", "a-b-c-"], 0,
    "sep replaces the default space between items. It isn't added after the last one.")
out("Printing", 'print("x", end="")\nprint("y")',
    ["xy", "x\ny", "x y", "y"], 0,
    "end=\"\" stops print from adding a newline, so the next print continues on the same line.")
out("Printing", 'import math\nprint(round(math.pi, 2))',
    ["3.14", "3.1", "3.142", "3"], 0,
    "round(value, 2) rounds to 2 decimal places.")

# ---------- Conditionals ----------
out("Conditionals", "x = 12\nif x > 10:\n    print(\"A\")\nelif x > 5:\n    print(\"B\")\nelse:\n    print(\"C\")",
    ["A", "A\nB", "B", "C"], 0,
    "In an if/elif/else chain, only the FIRST true condition runs. x > 10 is true, so B is skipped.")
out("Conditionals", "x = 12\nif x > 10:\n    print(\"A\")\nif x > 5:\n    print(\"B\")",
    ["A\nB", "A", "B", "Nothing"], 0,
    "These are two separate if statements (no elif), so both are checked and both are true.")
out("Conditionals", "guess = 4\nleft = 0\nif guess != 3 and left > 0:\n    print(\"try again\")\nelse:\n    print(\"done\")",
    ["done", "try again", "try again\ndone", "Error"], 0,
    "With and, BOTH sides must be true. left > 0 is false, so the else runs.")

# ---------- Loops and range ----------
out("Loops", 'for i in range(4, 9, 2):\n    print(i, end=" ")',
    ["4 6 8 ", "4 6 8 10 ", "4 5 6 7 8 ", "6 8 "], 0,
    "range(start, stop, step) includes start and stops BEFORE stop: 4, 6, 8.")
out("Loops", 'for i in range(8, 3, -2):\n    print(i, end=" ")',
    ["8 6 4 ", "8 6 4 2 ", "8 6 ", "3 5 7 "], 0,
    "A negative step counts down. It stops before reaching 3, so 8, 6, 4.")
out("Loops", "print(len(range(9)))",
    ["9", "8", "10", "0"], 0,
    "range(9) is 0 through 8, which is 9 numbers.")
out("Loops", "k = 2\nwhile k < 10:\n    k += 3\nprint(k)",
    ["11", "8", "10", "9"], 0,
    "k goes 2, 5, 8, 11. At 11 the condition k < 10 is false, so the loop stops and prints 11.")
out("Loops", 'total = 0\nfor ch in "hello":\n    total += 1\nprint(total)',
    ["5", "4", "hello", "1"], 0,
    "A string is a sequence, so the loop runs once per character: 5 times.")
out("Loops", 'while True:\n    word = "stop"\n    if word == "stop":\n        break\nprint("here")',
    ["here", "Nothing, it loops forever", "stop", "Error"], 0,
    "break exits the loop immediately, so the code after the loop runs.")
out("Loops", 'for i in range(3):\n    for j in range(2):\n        print(i, end="")\nprint()',
    ["001122", "012012", "010101", "012"], 0,
    "The inner loop runs 2 times for EACH value of i, and it prints i, so each i shows up twice.")

# ---------- Functions ----------
out("Functions", "def add(a, b):\n    print(a + b)\n\nresult = add(2, 3)\nprint(result)",
    ["5\nNone", "5\n5", "5", "None"], 0,
    "add() PRINTS 5 but doesn't RETURN anything, so result is None.")
out("Functions", "def area(r):\n    return 3 * r ** 2\n\nprint(area(2) * 2)",
    ["24", "12", "36", "144"], 0,
    "area(2) returns 3 * 4 = 12, then 12 * 2 = 24.")
out("Functions", "def stats(a, b):\n    return a + b, a * b\n\ns, p = stats(3, 4)\nprint(p)",
    ["12", "7", "(7, 12)", "Error"], 0,
    "The function returns a tuple (7, 12). Tuple unpacking puts 7 in s and 12 in p.")
out("Functions", 'def evens(stop=10):\n    for j in range(2, stop, 2):\n        print(j, end=" ")\n\nevens()',
    ["2 4 6 8 ", "2 4 6 8 10 ", "0 2 4 6 8 ", "Error, missing argument"], 0,
    "No argument was passed, so the default stop=10 is used. range stops before 10.")
concept("Functions", "In def say(message):, what is message?",
    ["A parameter", "An argument", "A return value", "A module"], 0,
    "A parameter is the variable in the function header. The value you pass in the call, like say(\"hi\"), is the argument.")
concept("Functions", "When does the body of a function run?",
    ["Only when the function is called", "When Python reads the def line", "When the file is saved", "Every time a variable changes"], 0,
    "Defining a function does nothing on its own. The body runs each time you call it.")

# ---------- Lists ----------
out("Lists", "nums = [100, 1, 10, 20]\nprint(nums[0], nums[-1])",
    ["100 20", "100 10", "1 20", "20 100"], 0,
    "Index 0 is the first item. Index -1 is the last item.")
out("Lists", 'candies = ["twix", "reeses", "oreos", "snickers"]\nprint(candies[1:3])',
    ["['reeses', 'oreos']", "['twix', 'reeses', 'oreos']", "['reeses', 'oreos', 'snickers']", "['oreos', 'snickers']"], 0,
    "Slices include the start index and stop BEFORE the end index: indexes 1 and 2.")
out("Lists", "nums = [3, 6, -1, 7, 9, 7]\nnums.remove(7)\nprint(nums)",
    ["[3, 6, -1, 9, 7]", "[3, 6, -1, 9]", "[3, 6, -1, 7, 9]", "[3, 6, -1, 7, 9, 7]"], 0,
    "remove() deletes only the FIRST matching value.")
out("Lists", "nums = [5, 6, 7]\nx = nums.pop(0)\nprint(x, nums)",
    ["5 [6, 7]", "7 [5, 6]", "0 [5, 6, 7]", "5 [5, 6, 7]"], 0,
    "pop(index) removes by POSITION and returns the removed item.")
out("Lists", "nested = [[0, 1], [2], [3], [4, 5], []]\nprint(len(nested), len(nested[3]))",
    ["5 2", "6 2", "5 1", "4 2"], 0,
    "The outer list has 5 items (the empty list counts). nested[3] is [4, 5], which has 2.")
out("Lists", 'print(2 * ["a", "b"])',
    ["['a', 'b', 'a', 'b']", "['aa', 'bb']", "[['a', 'b'], ['a', 'b']]", "Error"], 0,
    "Multiplying a list repeats its items.")
out("Lists", "nums = [4, 1, 3]\nnew = sorted(nums)\nprint(nums, new)",
    ["[4, 1, 3] [1, 3, 4]", "[1, 3, 4] [1, 3, 4]", "[4, 1, 3] None", "[1, 3, 4] None"], 0,
    "sorted() returns a NEW sorted list and leaves the original alone. nums.sort() would change nums in place.")

# ---------- Aliasing ----------
out("Aliasing", "list1 = [1, 2, 3]\nlist3 = list1\nlist3[1] = 200\nprint(list1)",
    ["[1, 200, 3]", "[1, 2, 3]", "[200, 2, 3]", "Error"], 0,
    "list3 = list1 doesn't copy. Both names point to the SAME list, so changing one changes both.")
out("Aliasing", "a = [1, 2, 3]\nb = a[:]\nb[0] = 99\nprint(a)",
    ["[1, 2, 3]", "[99, 2, 3]", "[99]", "Error"], 0,
    "a[:] makes a copy, so changing b doesn't touch a.")
out("Aliasing", "def clear_out(table):\n    table = []\n\nm = [1, 2]\nclear_out(m)\nprint(m)",
    ["[1, 2]", "[]", "None", "Error"], 0,
    "table = [] only points the local name at a new list. The original list m is unchanged.")
out("Aliasing", "def add_one(nums):\n    for i in range(len(nums)):\n        nums[i] += 1\n\nm = [1, 2]\nadd_one(m)\nprint(m)",
    ["[2, 3]", "[1, 2]", "None", "[1, 2, 1]"], 0,
    "nums is an alias for m, and nums[i] += 1 changes the shared list itself.")

# ---------- 2D lists ----------
out("2D lists", "matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nprint(matrix[1][2])",
    ["6", "8", "2", "4"], 0,
    "First index picks the row (row 1 is [4, 5, 6]). Second index picks the column (index 2 is 6).")
out("2D lists", "table = [[3, 9], [1, 4]]\ntotal = 0\nfor row in table:\n    total += max(row)\nprint(total)",
    ["13", "17", "9", "4"], 0,
    "The max of each row is 9 and 4, and 9 + 4 = 13.")

# ---------- Strings ----------
out("Strings", 'word = "starburst"\nprint(word[0], word[-1], word[1:4])',
    ["s t tar", "s t sta", "t s tar", "s t tarb"], 0,
    "word[0] is s, word[-1] is t, and word[1:4] is indexes 1 to 3: tar.")
out("Strings", 'print("  hi \\n".strip() + "!")',
    ["hi!", "  hi !", "hi !", "hi\n!"], 0,
    "strip() removes leading and trailing whitespace, including spaces and newlines.")
out("Strings", 'print("starburst".find("tar"), "starburst".find("xyz"))',
    ["1 -1", "1 0", "2 -1", "0 -1"], 0,
    "find() returns the starting index of the match, or -1 when it isn't found.")
out("Strings", 'print("*".join(["t", "wi", "x"]))',
    ["t*wi*x", "*t*wi*x*", "twix", "['t', 'wi', 'x']"], 0,
    "join() puts the separator BETWEEN items, not at the ends.")
out("Strings", 'print("a,b,c".split(","))',
    ["['a', 'b', 'c']", "['a,b,c']", "abc", "('a', 'b', 'c')"], 0,
    "split(\",\") breaks the string at each comma and returns a list.")
out("Strings", 'print("apple" < "starburst", "Starburst" < "starburst")',
    ["True True", "True False", "False True", "False False"], 0,
    "Strings compare by ASCII values. a comes before s, and uppercase letters (A is 65) come before lowercase (a is 97).")
concept("Strings", 'What happens when you run word = "hello" and then word[0] = "H"?',
    ["It crashes, because strings are immutable", "word becomes \"Hello\"", "word becomes \"H\"", "Nothing happens"], 0,
    "Strings can't be changed in place. You'd build a new one, like \"H\" + word[1:].")

# ---------- Tuples and dictionaries ----------
out("Dictionaries", 'caps = {"washington": "olympia", "idaho": "boise"}\ncaps["oregon"] = "salem"\nprint(len(caps), "olympia" in caps)',
    ["3 False", "3 True", "2 False", "3 olympia"], 0,
    "in checks the KEYS, not the values. You'd need \"olympia\" in caps.values().")
out("Dictionaries", 'd = {"I": 1, "V": 5}\nd["I"] = 10\nprint(d["I"] + d["V"])',
    ["15", "6", "11", "Error"], 0,
    "Keys are unique, so assigning to d[\"I\"] again overwrites 1 with 10. Then 10 + 5 = 15.")
concept("Dictionaries", "Which of these CANNOT be a dictionary key?",
    ["A list", "A string", "An int", "A tuple"], 0,
    "Lists are mutable, so they can't be dictionary keys. Strings, ints and tuples can.")
concept("Tuples", "What is the main difference between a tuple and a list?",
    ["A tuple is immutable (can't be changed)", "A tuple can't be indexed", "A tuple can only hold numbers", "A tuple has no order"], 0,
    "Tuples are like lists that can't be changed. Indexing and slicing work the same way.")

# ---------- File I/O ----------
concept("Files", 'What are the 3 steps of the file processing template?',
    ["Open, process (read or write), close", "Import, read, print", "Create, save, delete", "Open, write, return"], 0,
    "Open the file, read or write its contents, then close it.")
concept("Files", 'What does open("data.csv", "w") do if data.csv already has data in it?',
    ["Erases it and starts the file empty", "Adds new data at the end", "Opens it read-only", "Crashes"], 0,
    "\"w\" mode overwrites. Use \"r\" to read and \"a\" to append to the end.")
out("Files", 'line = "bob,22,spokane\\n"\nvalues = line.strip().split(",")\nprint(values[1])',
    ["22", "bob", "spokane", "22\\n"], 0,
    "strip() removes the newline, split(\",\") makes a list, and index 1 is \"22\".")
concept("Files", 'What does readlines() return?',
    ["A list of strings, one per line, each still ending in \\n", "One big string", "A 2D list", "The number of lines"], 0,
    "That's why the code-along strips each line before splitting it.")

# ---------- Lambda / map / filter ----------
out("Lambda", "nums = [3, 4, 5]\nprint(list(map(lambda x: 2 * x, nums)))",
    ["[6, 8, 10]", "[3, 4, 5, 3, 4, 5]", "24", "[5, 6, 7]"], 0,
    "map() applies the function to every item in the list.")
out("Lambda", "nums = [3, 4, 5]\nprint(list(filter(lambda x: x % 2 == 1, nums)))",
    ["[3, 5]", "[4]", "[True, False, True]", "[1, 0, 1]"], 0,
    "filter() keeps only the items where the function returns True. These are the odd numbers.")
out("Lambda", "from functools import reduce\nprint(reduce(lambda total, x: total + x, [3, 4, 5]))",
    ["12", "[3, 7, 12]", "60", "5"], 0,
    "reduce() combines the list into one value: (3 + 4) + 5 = 12.")

# ---------- Classes ----------
out("Classes", 'class Subject:\n    num_subjects = 0\n    def __init__(self, name):\n        self.name = name\n        Subject.num_subjects += 1\n\na = Subject("bob")\nb = Subject("mary")\nprint(Subject.num_subjects, b.name)',
    ["2 mary", "1 mary", "2 bob", "0 mary"], 0,
    "num_subjects is a class-level attribute shared by all objects, so it counts both. b.name is mary.")
concept("Classes", "In a method, what does self refer to?",
    ["The object the method was called on", "The class itself", "The first parameter you pass in the call", "The module"], 0,
    "In sub2.record_measurement(...), self refers to sub2.")
concept("Classes", "When is __str__() called?",
    ["Whenever Python needs a string version of the object, like print(obj)", "Only when you type obj.__str__()", "When the object is created", "When the object is deleted"], 0,
    "print(sub1) calls __str__() automatically. That's an implicit invocation.")


# ---------- Hints (one per question, same order as above) ----------
# A hint nudges toward the answer without giving it away.
HINTS = [
    # Operators / types / printing
    "There are three different division operators here: one gives a whole number, one gives the remainder, and one gives a decimal.",
    "Remember PEMDAS. Which goes first, ** or *?",
    "Go one line at a time and write down what x is after each line.",
    "Look at the quotes around 5. What type is x?",
    "Does 5.7 have a decimal part? What does Python call numbers like that?",
    "sep goes between items. Does it also go after the last one?",
    "Normally print() ends with a newline. What does end=\"\" change?",
    "The second argument to round() is the number of decimal places.",
    # Conditionals
    "In an if/elif/else chain, how many branches can run?",
    "Is the second one an elif or a separate if?",
    "With and, both sides have to be true. Check left > 0.",
    # Loops
    "range() includes the start but stops before the stop value.",
    "A negative step counts down. Does it ever reach 3?",
    "range(9) starts at 0. List out the numbers it makes and count them.",
    "Track k: start at 2 and add 3 each time. When does k < 10 become false?",
    "A for loop over a string runs once per what?",
    "What does break do to the loop it's in?",
    "The inner loop prints i, not j. How many times does the inner loop run for each i?",
    # Functions
    "Does add() have a return statement? What does a function give back without one?",
    "Figure out what area(2) returns first, then multiply.",
    "The function returns two values in order. Which one goes into p?",
    "No argument was passed in the call, so what value does stop get?",
    "Is message in the function header or in the function call?",
    "Writing def creates the function. What makes it actually run?",
    # Lists
    "Negative indexes count from the end of the list.",
    "Slices include the start index but not the end index.",
    "There are two 7s. Does remove() take out all of them?",
    "pop() uses a position, not a value, and it gives back what it removed.",
    "Count every item in the outer list, including the empty one. Then look at nested[3].",
    "Multiplying a string repeats it. What would multiplying a list do?",
    "Does sorted() change the original list or make a new one?",
    # Aliasing
    "Does list3 = list1 make a copy, or just another name for the same list?",
    "What does [:] with no start or end index make?",
    "table = [] points table at a brand new list. Does that change the list m points to?",
    "nums[i] += 1 changes items inside the list. Is nums the same list as m?",
    # 2D lists
    "First index is the row, second is the column. Both start at 0.",
    "Find the biggest number in each row, then add them.",
    # Strings
    "Index 0 is the first letter and -1 is the last. [1:4] gives indexes 1, 2 and 3.",
    "strip() removes whitespace from which parts of the string?",
    "find() gives the index where the match starts. What does it give when there's no match?",
    "join() puts the separator between items. Does it add one at the start or end?",
    "split() turns a string into what type?",
    "Strings compare by ASCII value. Do uppercase letters come before or after lowercase?",
    "Can you change a string in place, the way you can change a list?",
    # Dictionaries / tuples
    "When you use in with a dictionary, does it check the keys or the values?",
    "A dictionary can't have two of the same key. What happens to the old value?",
    "Dictionary keys can't change after they're added. Which of these can be changed?",
    "Functions use tuples to return multiple values safely. What can't you do to a tuple?",
    # Files
    "Before you can read a file you have to get it ready, and when you're done you clean up.",
    "w stands for write. Does it add to the file or start fresh?",
    "strip, then split on commas, then grab index 1. Index 0 is the first value.",
    "Each line from the file keeps something at the end. That's why the code-along calls strip().",
    # Lambda
    "map() runs the lambda on every item in the list.",
    "filter() keeps the items where the lambda returns True. Which numbers are odd?",
    "reduce() combines the list into one value, two items at a time.",
    # Classes
    "num_subjects belongs to the class, not to each object. How many objects were made?",
    "In sub2.record_measurement(...), what's to the left of the dot?",
    "What does print() need from an object in order to show it?",
]
assert len(HINTS) == len(Q), f"{len(HINTS)} hints for {len(Q)} questions"
for q, h in zip(Q, HINTS):
    q["hint"] = h


def run(code):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        exec(code, {})
    return buf.getvalue()

errors = 0
for i, q in enumerate(Q):
    assert len(set(q["options"])) == len(q["options"]), f"dup options in {i}"
    if q["kind"] == "output":
        actual = run(q["code"]).rstrip("\n")
        expected = q["options"][q["answer"]]
        if actual != expected.replace("\\n", "\n") and actual != expected:
            print(f"MISMATCH #{i} [{q['topic']}]\n code:\n{q['code']}\n expected: {expected!r}\n actual:   {actual!r}\n")
            errors += 1
        # make sure no wrong option also matches
        for j, o in enumerate(q["options"]):
            if j != q["answer"] and o == actual:
                print(f"WRONG OPTION ALSO CORRECT #{i}"); errors += 1

print(f"{len(Q)} questions, {errors} errors")
if errors:
    sys.exit(1)

outpath = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "js", "questions.js")
os.makedirs(os.path.dirname(outpath), exist_ok=True)
with open(outpath, "w") as f:
    f.write("// CS 121 quiz bank. Generated from build/questions_src.py; every output answer was checked by running the code.\n")
    f.write("const QUESTIONS = " + json.dumps(Q, indent=1) + ";\n")
print("wrote", os.path.normpath(outpath))
