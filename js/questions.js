// CS 121 quiz bank. Generated from build/questions_src.py; every output answer was checked by running the code.
const QUESTIONS = [
 {
  "kind": "output",
  "topic": "Operators",
  "code": "print(5 // 2, 5 % 2, 5 / 2)",
  "prompt": "What does this code print?",
  "options": [
   "2 1 2.5",
   "2.5 1 2",
   "2 0 2.5",
   "3 1 2.5"
  ],
  "answer": 0,
  "why": "// is integer division (2), % is the remainder (1), and / is normal division (2.5).",
  "hint": "There are three different division operators here: one gives a whole number, one gives the remainder, and one gives a decimal."
 },
 {
  "kind": "output",
  "topic": "Operators",
  "code": "print(2 ** 3 + 4 * 2)",
  "prompt": "What does this code print?",
  "options": [
   "16",
   "64",
   "14",
   "22"
  ],
  "answer": 0,
  "why": "PEMDAS: exponent first (2 ** 3 = 8), then multiply (4 * 2 = 8), then add: 16.",
  "hint": "Remember PEMDAS. Which goes first, ** or *?"
 },
 {
  "kind": "output",
  "topic": "Operators",
  "code": "x = 7\nx -= 2\nx *= 3\nprint(x)",
  "prompt": "What does this code print?",
  "options": [
   "15",
   "19",
   "21",
   "5"
  ],
  "answer": 0,
  "why": "x starts at 7, x -= 2 makes it 5, x *= 3 makes it 15.",
  "hint": "Go one line at a time and write down what x is after each line."
 },
 {
  "kind": "output",
  "topic": "Types",
  "code": "x = \"5\"\nprint(3 * x)",
  "prompt": "What does this code print?",
  "options": [
   "555",
   "15",
   "Error",
   "5 5 5"
  ],
  "answer": 0,
  "why": "x is a string, so * is string repetition, not math. You'd need int(x) to get 15.",
  "hint": "Look at the quotes around 5. What type is x?"
 },
 {
  "kind": "output",
  "topic": "Types",
  "code": "x = 5.7\nprint(type(x))",
  "prompt": "What does this code print?",
  "options": [
   "<class 'float'>",
   "<class 'int'>",
   "<class 'str'>",
   "<class 'double'>"
  ],
  "answer": 0,
  "why": "A number with a decimal part is a float. Python has no 'double' type.",
  "hint": "Does 5.7 have a decimal part? What does Python call numbers like that?"
 },
 {
  "kind": "output",
  "topic": "Printing",
  "code": "print(\"a\", \"b\", \"c\", sep=\"-\")",
  "prompt": "What does this code print?",
  "options": [
   "a-b-c",
   "a b c",
   "abc",
   "a-b-c-"
  ],
  "answer": 0,
  "why": "sep replaces the default space between items. It isn't added after the last one.",
  "hint": "sep goes between items. Does it also go after the last one?"
 },
 {
  "kind": "output",
  "topic": "Printing",
  "code": "print(\"x\", end=\"\")\nprint(\"y\")",
  "prompt": "What does this code print?",
  "options": [
   "xy",
   "x\ny",
   "x y",
   "y"
  ],
  "answer": 0,
  "why": "end=\"\" stops print from adding a newline, so the next print continues on the same line.",
  "hint": "Normally print() ends with a newline. What does end=\"\" change?"
 },
 {
  "kind": "output",
  "topic": "Printing",
  "code": "import math\nprint(round(math.pi, 2))",
  "prompt": "What does this code print?",
  "options": [
   "3.14",
   "3.1",
   "3.142",
   "3"
  ],
  "answer": 0,
  "why": "round(value, 2) rounds to 2 decimal places.",
  "hint": "The second argument to round() is the number of decimal places."
 },
 {
  "kind": "output",
  "topic": "Conditionals",
  "code": "x = 12\nif x > 10:\n    print(\"A\")\nelif x > 5:\n    print(\"B\")\nelse:\n    print(\"C\")",
  "prompt": "What does this code print?",
  "options": [
   "A",
   "A\nB",
   "B",
   "C"
  ],
  "answer": 0,
  "why": "In an if/elif/else chain, only the FIRST true condition runs. x > 10 is true, so B is skipped.",
  "hint": "In an if/elif/else chain, how many branches can run?"
 },
 {
  "kind": "output",
  "topic": "Conditionals",
  "code": "x = 12\nif x > 10:\n    print(\"A\")\nif x > 5:\n    print(\"B\")",
  "prompt": "What does this code print?",
  "options": [
   "A\nB",
   "A",
   "B",
   "Nothing"
  ],
  "answer": 0,
  "why": "These are two separate if statements (no elif), so both are checked and both are true.",
  "hint": "Is the second one an elif or a separate if?"
 },
 {
  "kind": "output",
  "topic": "Conditionals",
  "code": "guess = 4\nleft = 0\nif guess != 3 and left > 0:\n    print(\"try again\")\nelse:\n    print(\"done\")",
  "prompt": "What does this code print?",
  "options": [
   "done",
   "try again",
   "try again\ndone",
   "Error"
  ],
  "answer": 0,
  "why": "With and, BOTH sides must be true. left > 0 is false, so the else runs.",
  "hint": "With and, both sides have to be true. Check left > 0."
 },
 {
  "kind": "output",
  "topic": "Loops",
  "code": "for i in range(4, 9, 2):\n    print(i, end=\" \")",
  "prompt": "What does this code print?",
  "options": [
   "4 6 8 ",
   "4 6 8 10 ",
   "4 5 6 7 8 ",
   "6 8 "
  ],
  "answer": 0,
  "why": "range(start, stop, step) includes start and stops BEFORE stop: 4, 6, 8.",
  "hint": "range() includes the start but stops before the stop value."
 },
 {
  "kind": "output",
  "topic": "Loops",
  "code": "for i in range(8, 3, -2):\n    print(i, end=\" \")",
  "prompt": "What does this code print?",
  "options": [
   "8 6 4 ",
   "8 6 4 2 ",
   "8 6 ",
   "3 5 7 "
  ],
  "answer": 0,
  "why": "A negative step counts down. It stops before reaching 3, so 8, 6, 4.",
  "hint": "A negative step counts down. Does it ever reach 3?"
 },
 {
  "kind": "output",
  "topic": "Loops",
  "code": "print(len(range(9)))",
  "prompt": "What does this code print?",
  "options": [
   "9",
   "8",
   "10",
   "0"
  ],
  "answer": 0,
  "why": "range(9) is 0 through 8, which is 9 numbers.",
  "hint": "range(9) starts at 0. List out the numbers it makes and count them."
 },
 {
  "kind": "output",
  "topic": "Loops",
  "code": "k = 2\nwhile k < 10:\n    k += 3\nprint(k)",
  "prompt": "What does this code print?",
  "options": [
   "11",
   "8",
   "10",
   "9"
  ],
  "answer": 0,
  "why": "k goes 2, 5, 8, 11. At 11 the condition k < 10 is false, so the loop stops and prints 11.",
  "hint": "Track k: start at 2 and add 3 each time. When does k < 10 become false?"
 },
 {
  "kind": "output",
  "topic": "Loops",
  "code": "total = 0\nfor ch in \"hello\":\n    total += 1\nprint(total)",
  "prompt": "What does this code print?",
  "options": [
   "5",
   "4",
   "hello",
   "1"
  ],
  "answer": 0,
  "why": "A string is a sequence, so the loop runs once per character: 5 times.",
  "hint": "A for loop over a string runs once per what?"
 },
 {
  "kind": "output",
  "topic": "Loops",
  "code": "while True:\n    word = \"stop\"\n    if word == \"stop\":\n        break\nprint(\"here\")",
  "prompt": "What does this code print?",
  "options": [
   "here",
   "Nothing, it loops forever",
   "stop",
   "Error"
  ],
  "answer": 0,
  "why": "break exits the loop immediately, so the code after the loop runs.",
  "hint": "What does break do to the loop it's in?"
 },
 {
  "kind": "output",
  "topic": "Loops",
  "code": "for i in range(3):\n    for j in range(2):\n        print(i, end=\"\")\nprint()",
  "prompt": "What does this code print?",
  "options": [
   "001122",
   "012012",
   "010101",
   "012"
  ],
  "answer": 0,
  "why": "The inner loop runs 2 times for EACH value of i, and it prints i, so each i shows up twice.",
  "hint": "The inner loop prints i, not j. How many times does the inner loop run for each i?"
 },
 {
  "kind": "output",
  "topic": "Functions",
  "code": "def add(a, b):\n    print(a + b)\n\nresult = add(2, 3)\nprint(result)",
  "prompt": "What does this code print?",
  "options": [
   "5\nNone",
   "5\n5",
   "5",
   "None"
  ],
  "answer": 0,
  "why": "add() PRINTS 5 but doesn't RETURN anything, so result is None.",
  "hint": "Does add() have a return statement? What does a function give back without one?"
 },
 {
  "kind": "output",
  "topic": "Functions",
  "code": "def area(r):\n    return 3 * r ** 2\n\nprint(area(2) * 2)",
  "prompt": "What does this code print?",
  "options": [
   "24",
   "12",
   "36",
   "144"
  ],
  "answer": 0,
  "why": "area(2) returns 3 * 4 = 12, then 12 * 2 = 24.",
  "hint": "Figure out what area(2) returns first, then multiply."
 },
 {
  "kind": "output",
  "topic": "Functions",
  "code": "def stats(a, b):\n    return a + b, a * b\n\ns, p = stats(3, 4)\nprint(p)",
  "prompt": "What does this code print?",
  "options": [
   "12",
   "7",
   "(7, 12)",
   "Error"
  ],
  "answer": 0,
  "why": "The function returns a tuple (7, 12). Tuple unpacking puts 7 in s and 12 in p.",
  "hint": "The function returns two values in order. Which one goes into p?"
 },
 {
  "kind": "output",
  "topic": "Functions",
  "code": "def evens(stop=10):\n    for j in range(2, stop, 2):\n        print(j, end=\" \")\n\nevens()",
  "prompt": "What does this code print?",
  "options": [
   "2 4 6 8 ",
   "2 4 6 8 10 ",
   "0 2 4 6 8 ",
   "Error, missing argument"
  ],
  "answer": 0,
  "why": "No argument was passed, so the default stop=10 is used. range stops before 10.",
  "hint": "No argument was passed in the call, so what value does stop get?"
 },
 {
  "kind": "concept",
  "topic": "Functions",
  "code": "",
  "prompt": "In def say(message):, what is message?",
  "options": [
   "A parameter",
   "An argument",
   "A return value",
   "A module"
  ],
  "answer": 0,
  "why": "A parameter is the variable in the function header. The value you pass in the call, like say(\"hi\"), is the argument.",
  "hint": "Is message in the function header or in the function call?"
 },
 {
  "kind": "concept",
  "topic": "Functions",
  "code": "",
  "prompt": "When does the body of a function run?",
  "options": [
   "Only when the function is called",
   "When Python reads the def line",
   "When the file is saved",
   "Every time a variable changes"
  ],
  "answer": 0,
  "why": "Defining a function does nothing on its own. The body runs each time you call it.",
  "hint": "Writing def creates the function. What makes it actually run?"
 },
 {
  "kind": "output",
  "topic": "Lists",
  "code": "nums = [100, 1, 10, 20]\nprint(nums[0], nums[-1])",
  "prompt": "What does this code print?",
  "options": [
   "100 20",
   "100 10",
   "1 20",
   "20 100"
  ],
  "answer": 0,
  "why": "Index 0 is the first item. Index -1 is the last item.",
  "hint": "Negative indexes count from the end of the list."
 },
 {
  "kind": "output",
  "topic": "Lists",
  "code": "candies = [\"twix\", \"reeses\", \"oreos\", \"snickers\"]\nprint(candies[1:3])",
  "prompt": "What does this code print?",
  "options": [
   "['reeses', 'oreos']",
   "['twix', 'reeses', 'oreos']",
   "['reeses', 'oreos', 'snickers']",
   "['oreos', 'snickers']"
  ],
  "answer": 0,
  "why": "Slices include the start index and stop BEFORE the end index: indexes 1 and 2.",
  "hint": "Slices include the start index but not the end index."
 },
 {
  "kind": "output",
  "topic": "Lists",
  "code": "nums = [3, 6, -1, 7, 9, 7]\nnums.remove(7)\nprint(nums)",
  "prompt": "What does this code print?",
  "options": [
   "[3, 6, -1, 9, 7]",
   "[3, 6, -1, 9]",
   "[3, 6, -1, 7, 9]",
   "[3, 6, -1, 7, 9, 7]"
  ],
  "answer": 0,
  "why": "remove() deletes only the FIRST matching value.",
  "hint": "There are two 7s. Does remove() take out all of them?"
 },
 {
  "kind": "output",
  "topic": "Lists",
  "code": "nums = [5, 6, 7]\nx = nums.pop(0)\nprint(x, nums)",
  "prompt": "What does this code print?",
  "options": [
   "5 [6, 7]",
   "7 [5, 6]",
   "0 [5, 6, 7]",
   "5 [5, 6, 7]"
  ],
  "answer": 0,
  "why": "pop(index) removes by POSITION and returns the removed item.",
  "hint": "pop() uses a position, not a value, and it gives back what it removed."
 },
 {
  "kind": "output",
  "topic": "Lists",
  "code": "nested = [[0, 1], [2], [3], [4, 5], []]\nprint(len(nested), len(nested[3]))",
  "prompt": "What does this code print?",
  "options": [
   "5 2",
   "6 2",
   "5 1",
   "4 2"
  ],
  "answer": 0,
  "why": "The outer list has 5 items (the empty list counts). nested[3] is [4, 5], which has 2.",
  "hint": "Count every item in the outer list, including the empty one. Then look at nested[3]."
 },
 {
  "kind": "output",
  "topic": "Lists",
  "code": "print(2 * [\"a\", \"b\"])",
  "prompt": "What does this code print?",
  "options": [
   "['a', 'b', 'a', 'b']",
   "['aa', 'bb']",
   "[['a', 'b'], ['a', 'b']]",
   "Error"
  ],
  "answer": 0,
  "why": "Multiplying a list repeats its items.",
  "hint": "Multiplying a string repeats it. What would multiplying a list do?"
 },
 {
  "kind": "output",
  "topic": "Lists",
  "code": "nums = [4, 1, 3]\nnew = sorted(nums)\nprint(nums, new)",
  "prompt": "What does this code print?",
  "options": [
   "[4, 1, 3] [1, 3, 4]",
   "[1, 3, 4] [1, 3, 4]",
   "[4, 1, 3] None",
   "[1, 3, 4] None"
  ],
  "answer": 0,
  "why": "sorted() returns a NEW sorted list and leaves the original alone. nums.sort() would change nums in place.",
  "hint": "Does sorted() change the original list or make a new one?"
 },
 {
  "kind": "output",
  "topic": "Aliasing",
  "code": "list1 = [1, 2, 3]\nlist3 = list1\nlist3[1] = 200\nprint(list1)",
  "prompt": "What does this code print?",
  "options": [
   "[1, 200, 3]",
   "[1, 2, 3]",
   "[200, 2, 3]",
   "Error"
  ],
  "answer": 0,
  "why": "list3 = list1 doesn't copy. Both names point to the SAME list, so changing one changes both.",
  "hint": "Does list3 = list1 make a copy, or just another name for the same list?"
 },
 {
  "kind": "output",
  "topic": "Aliasing",
  "code": "a = [1, 2, 3]\nb = a[:]\nb[0] = 99\nprint(a)",
  "prompt": "What does this code print?",
  "options": [
   "[1, 2, 3]",
   "[99, 2, 3]",
   "[99]",
   "Error"
  ],
  "answer": 0,
  "why": "a[:] makes a copy, so changing b doesn't touch a.",
  "hint": "What does [:] with no start or end index make?"
 },
 {
  "kind": "output",
  "topic": "Aliasing",
  "code": "def clear_out(table):\n    table = []\n\nm = [1, 2]\nclear_out(m)\nprint(m)",
  "prompt": "What does this code print?",
  "options": [
   "[1, 2]",
   "[]",
   "None",
   "Error"
  ],
  "answer": 0,
  "why": "table = [] only points the local name at a new list. The original list m is unchanged.",
  "hint": "table = [] points table at a brand new list. Does that change the list m points to?"
 },
 {
  "kind": "output",
  "topic": "Aliasing",
  "code": "def add_one(nums):\n    for i in range(len(nums)):\n        nums[i] += 1\n\nm = [1, 2]\nadd_one(m)\nprint(m)",
  "prompt": "What does this code print?",
  "options": [
   "[2, 3]",
   "[1, 2]",
   "None",
   "[1, 2, 1]"
  ],
  "answer": 0,
  "why": "nums is an alias for m, and nums[i] += 1 changes the shared list itself.",
  "hint": "nums[i] += 1 changes items inside the list. Is nums the same list as m?"
 },
 {
  "kind": "output",
  "topic": "2D lists",
  "code": "matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nprint(matrix[1][2])",
  "prompt": "What does this code print?",
  "options": [
   "6",
   "8",
   "2",
   "4"
  ],
  "answer": 0,
  "why": "First index picks the row (row 1 is [4, 5, 6]). Second index picks the column (index 2 is 6).",
  "hint": "First index is the row, second is the column. Both start at 0."
 },
 {
  "kind": "output",
  "topic": "2D lists",
  "code": "table = [[3, 9], [1, 4]]\ntotal = 0\nfor row in table:\n    total += max(row)\nprint(total)",
  "prompt": "What does this code print?",
  "options": [
   "13",
   "17",
   "9",
   "4"
  ],
  "answer": 0,
  "why": "The max of each row is 9 and 4, and 9 + 4 = 13.",
  "hint": "Find the biggest number in each row, then add them."
 },
 {
  "kind": "output",
  "topic": "Strings",
  "code": "word = \"starburst\"\nprint(word[0], word[-1], word[1:4])",
  "prompt": "What does this code print?",
  "options": [
   "s t tar",
   "s t sta",
   "t s tar",
   "s t tarb"
  ],
  "answer": 0,
  "why": "word[0] is s, word[-1] is t, and word[1:4] is indexes 1 to 3: tar.",
  "hint": "Index 0 is the first letter and -1 is the last. [1:4] gives indexes 1, 2 and 3."
 },
 {
  "kind": "output",
  "topic": "Strings",
  "code": "print(\"  hi \\n\".strip() + \"!\")",
  "prompt": "What does this code print?",
  "options": [
   "hi!",
   "  hi !",
   "hi !",
   "hi\n!"
  ],
  "answer": 0,
  "why": "strip() removes leading and trailing whitespace, including spaces and newlines.",
  "hint": "strip() removes whitespace from which parts of the string?"
 },
 {
  "kind": "output",
  "topic": "Strings",
  "code": "print(\"starburst\".find(\"tar\"), \"starburst\".find(\"xyz\"))",
  "prompt": "What does this code print?",
  "options": [
   "1 -1",
   "1 0",
   "2 -1",
   "0 -1"
  ],
  "answer": 0,
  "why": "find() returns the starting index of the match, or -1 when it isn't found.",
  "hint": "find() gives the index where the match starts. What does it give when there's no match?"
 },
 {
  "kind": "output",
  "topic": "Strings",
  "code": "print(\"*\".join([\"t\", \"wi\", \"x\"]))",
  "prompt": "What does this code print?",
  "options": [
   "t*wi*x",
   "*t*wi*x*",
   "twix",
   "['t', 'wi', 'x']"
  ],
  "answer": 0,
  "why": "join() puts the separator BETWEEN items, not at the ends.",
  "hint": "join() puts the separator between items. Does it add one at the start or end?"
 },
 {
  "kind": "output",
  "topic": "Strings",
  "code": "print(\"a,b,c\".split(\",\"))",
  "prompt": "What does this code print?",
  "options": [
   "['a', 'b', 'c']",
   "['a,b,c']",
   "abc",
   "('a', 'b', 'c')"
  ],
  "answer": 0,
  "why": "split(\",\") breaks the string at each comma and returns a list.",
  "hint": "split() turns a string into what type?"
 },
 {
  "kind": "output",
  "topic": "Strings",
  "code": "print(\"apple\" < \"starburst\", \"Starburst\" < \"starburst\")",
  "prompt": "What does this code print?",
  "options": [
   "True True",
   "True False",
   "False True",
   "False False"
  ],
  "answer": 0,
  "why": "Strings compare by ASCII values. a comes before s, and uppercase letters (A is 65) come before lowercase (a is 97).",
  "hint": "Strings compare by ASCII value. Do uppercase letters come before or after lowercase?"
 },
 {
  "kind": "concept",
  "topic": "Strings",
  "code": "",
  "prompt": "What happens when you run word = \"hello\" and then word[0] = \"H\"?",
  "options": [
   "It crashes, because strings are immutable",
   "word becomes \"Hello\"",
   "word becomes \"H\"",
   "Nothing happens"
  ],
  "answer": 0,
  "why": "Strings can't be changed in place. You'd build a new one, like \"H\" + word[1:].",
  "hint": "Can you change a string in place, the way you can change a list?"
 },
 {
  "kind": "output",
  "topic": "Dictionaries",
  "code": "caps = {\"washington\": \"olympia\", \"idaho\": \"boise\"}\ncaps[\"oregon\"] = \"salem\"\nprint(len(caps), \"olympia\" in caps)",
  "prompt": "What does this code print?",
  "options": [
   "3 False",
   "3 True",
   "2 False",
   "3 olympia"
  ],
  "answer": 0,
  "why": "in checks the KEYS, not the values. You'd need \"olympia\" in caps.values().",
  "hint": "When you use in with a dictionary, does it check the keys or the values?"
 },
 {
  "kind": "output",
  "topic": "Dictionaries",
  "code": "d = {\"I\": 1, \"V\": 5}\nd[\"I\"] = 10\nprint(d[\"I\"] + d[\"V\"])",
  "prompt": "What does this code print?",
  "options": [
   "15",
   "6",
   "11",
   "Error"
  ],
  "answer": 0,
  "why": "Keys are unique, so assigning to d[\"I\"] again overwrites 1 with 10. Then 10 + 5 = 15.",
  "hint": "A dictionary can't have two of the same key. What happens to the old value?"
 },
 {
  "kind": "concept",
  "topic": "Dictionaries",
  "code": "",
  "prompt": "Which of these CANNOT be a dictionary key?",
  "options": [
   "A list",
   "A string",
   "An int",
   "A tuple"
  ],
  "answer": 0,
  "why": "Lists are mutable, so they can't be dictionary keys. Strings, ints and tuples can.",
  "hint": "Dictionary keys can't change after they're added. Which of these can be changed?"
 },
 {
  "kind": "concept",
  "topic": "Tuples",
  "code": "",
  "prompt": "What is the main difference between a tuple and a list?",
  "options": [
   "A tuple is immutable (can't be changed)",
   "A tuple can't be indexed",
   "A tuple can only hold numbers",
   "A tuple has no order"
  ],
  "answer": 0,
  "why": "Tuples are like lists that can't be changed. Indexing and slicing work the same way.",
  "hint": "Functions use tuples to return multiple values safely. What can't you do to a tuple?"
 },
 {
  "kind": "concept",
  "topic": "Files",
  "code": "",
  "prompt": "What are the 3 steps of the file processing template?",
  "options": [
   "Open, process (read or write), close",
   "Import, read, print",
   "Create, save, delete",
   "Open, write, return"
  ],
  "answer": 0,
  "why": "Open the file, read or write its contents, then close it.",
  "hint": "Before you can read a file you have to get it ready, and when you're done you clean up."
 },
 {
  "kind": "concept",
  "topic": "Files",
  "code": "",
  "prompt": "What does open(\"data.csv\", \"w\") do if data.csv already has data in it?",
  "options": [
   "Erases it and starts the file empty",
   "Adds new data at the end",
   "Opens it read-only",
   "Crashes"
  ],
  "answer": 0,
  "why": "\"w\" mode overwrites. Use \"r\" to read and \"a\" to append to the end.",
  "hint": "w stands for write. Does it add to the file or start fresh?"
 },
 {
  "kind": "output",
  "topic": "Files",
  "code": "line = \"bob,22,spokane\\n\"\nvalues = line.strip().split(\",\")\nprint(values[1])",
  "prompt": "What does this code print?",
  "options": [
   "22",
   "bob",
   "spokane",
   "22\\n"
  ],
  "answer": 0,
  "why": "strip() removes the newline, split(\",\") makes a list, and index 1 is \"22\".",
  "hint": "strip, then split on commas, then grab index 1. Index 0 is the first value."
 },
 {
  "kind": "concept",
  "topic": "Files",
  "code": "",
  "prompt": "What does readlines() return?",
  "options": [
   "A list of strings, one per line, each still ending in \\n",
   "One big string",
   "A 2D list",
   "The number of lines"
  ],
  "answer": 0,
  "why": "That's why the code-along strips each line before splitting it.",
  "hint": "Each line from the file keeps something at the end. That's why the code-along calls strip()."
 },
 {
  "kind": "output",
  "topic": "Lambda",
  "code": "nums = [3, 4, 5]\nprint(list(map(lambda x: 2 * x, nums)))",
  "prompt": "What does this code print?",
  "options": [
   "[6, 8, 10]",
   "[3, 4, 5, 3, 4, 5]",
   "24",
   "[5, 6, 7]"
  ],
  "answer": 0,
  "why": "map() applies the function to every item in the list.",
  "hint": "map() runs the lambda on every item in the list."
 },
 {
  "kind": "output",
  "topic": "Lambda",
  "code": "nums = [3, 4, 5]\nprint(list(filter(lambda x: x % 2 == 1, nums)))",
  "prompt": "What does this code print?",
  "options": [
   "[3, 5]",
   "[4]",
   "[True, False, True]",
   "[1, 0, 1]"
  ],
  "answer": 0,
  "why": "filter() keeps only the items where the function returns True. These are the odd numbers.",
  "hint": "filter() keeps the items where the lambda returns True. Which numbers are odd?"
 },
 {
  "kind": "output",
  "topic": "Lambda",
  "code": "from functools import reduce\nprint(reduce(lambda total, x: total + x, [3, 4, 5]))",
  "prompt": "What does this code print?",
  "options": [
   "12",
   "[3, 7, 12]",
   "60",
   "5"
  ],
  "answer": 0,
  "why": "reduce() combines the list into one value: (3 + 4) + 5 = 12.",
  "hint": "reduce() combines the list into one value, two items at a time."
 },
 {
  "kind": "output",
  "topic": "Classes",
  "code": "class Subject:\n    num_subjects = 0\n    def __init__(self, name):\n        self.name = name\n        Subject.num_subjects += 1\n\na = Subject(\"bob\")\nb = Subject(\"mary\")\nprint(Subject.num_subjects, b.name)",
  "prompt": "What does this code print?",
  "options": [
   "2 mary",
   "1 mary",
   "2 bob",
   "0 mary"
  ],
  "answer": 0,
  "why": "num_subjects is a class-level attribute shared by all objects, so it counts both. b.name is mary.",
  "hint": "num_subjects belongs to the class, not to each object. How many objects were made?"
 },
 {
  "kind": "concept",
  "topic": "Classes",
  "code": "",
  "prompt": "In a method, what does self refer to?",
  "options": [
   "The object the method was called on",
   "The class itself",
   "The first parameter you pass in the call",
   "The module"
  ],
  "answer": 0,
  "why": "In sub2.record_measurement(...), self refers to sub2.",
  "hint": "In sub2.record_measurement(...), what's to the left of the dot?"
 },
 {
  "kind": "concept",
  "topic": "Classes",
  "code": "",
  "prompt": "When is __str__() called?",
  "options": [
   "Whenever Python needs a string version of the object, like print(obj)",
   "Only when you type obj.__str__()",
   "When the object is created",
   "When the object is deleted"
  ],
  "answer": 0,
  "why": "print(sub1) calls __str__() automatically. That's an implicit invocation.",
  "hint": "What does print() need from an object in order to show it?"
 }
];
