const courses = [
  {
    id: 'c',
    title: 'C Programming',
    description: 'Master the foundation of all modern programming. Learn memory management, pointers, and systems-level thinking.',
    icon: 'C',
    color: '#00bcd4',
    gradient: 'linear-gradient(135deg, #00bcd4, #006064)',
    lessonCount: 42,
    duration: '8 weeks',
    students: 8420,
    rating: 4.9,
    tags: ['Systems', 'Low-level', 'Foundational'],
    curriculum: [
      {
        level: 'beginner',
        title: 'C Fundamentals',
        lessons: [
          {
            id: 1,
            title: 'Introduction to C & Setup',
            duration: '15 min',
            notes: 'Think of C like the blueprint for a house — almost every modern programming language (Python, Java, JavaScript) was built on ideas from C. It was created in the 1970s by Dennis Ritchie and still powers operating systems, game engines, and embedded devices today.\n\n📌 Key Points:\n• C is a compiled language — you write code, then a compiler turns it into a machine-executable file\n• Every C program must have a main() function — that is where execution begins\n• #include <stdio.h> imports the standard input/output library (needed for printf)\n• GCC is the most popular free C compiler — available on Linux, Mac, and Windows\n• The return 0; at the end of main() tells the operating system the program finished successfully\n• C is case-sensitive: Main is not the same as main\n\n🔑 Syntax:\n  #include <stdio.h>\n  int main() {\n      // your code here\n      return 0;\n  }\n\n💡 Tip: Install VS Code with the C/C++ extension and MinGW (Windows) or GCC (Mac/Linux) to get a full coding environment.\n💡 Tip: Compile your file in the terminal with: gcc hello.c -o hello, then run it with: ./hello\n\n⚠️ Common Mistake: Forgetting the semicolon at the end of every statement. C will refuse to compile and show an error.',
            codeExamples: [
              {
                title: '1. Hello World — your first C program',
                code: '#include <stdio.h>   // include the standard input/output library\n\nint main() {          // every C program starts here\n    printf("Hello, World!\\n");  // print text to the screen\n    return 0;         // 0 means success\n}'
              },
              {
                title: '2. Printing multiple lines',
                code: '#include <stdio.h>\n\nint main() {\n    printf("Line 1: Welcome to C!\\n");\n    printf("Line 2: Let\'s start coding.\\n");\n    printf("Line 3: C is powerful!\\n");\n    return 0;\n}'
              },
              {
                title: '3. Using comments in C',
                code: '#include <stdio.h>\n\n// This is a single-line comment — the compiler ignores it\n\n/*\n   This is a multi-line comment.\n   Great for longer explanations.\n*/\n\nint main() {\n    printf("Comments keep code readable!\\n");\n    return 0;\n}'
              }
            ]
          },
          {
            id: 2,
            title: 'Variables & Data Types',
            duration: '20 min',
            notes: 'Think of a variable like a labeled box — you give the box a name, decide what kind of thing it can hold, and then put a value inside it. In C, you must tell the compiler what type of value the box will hold before you use it.\n\n📌 Key Points:\n• int stores whole numbers like 5, -10, or 1000\n• float stores decimal numbers with about 6 digits of precision\n• double stores decimal numbers with about 15 digits of precision (more accurate than float)\n• char stores a single character like \'A\' or \'z\' (always use single quotes)\n• You must declare a variable before using it: type name = value;\n• Variables without an assigned value contain random "garbage" data\n\n🔑 Syntax:\n  int age = 25;\n  float price = 9.99;\n  double pi = 3.14159265358979;\n  char grade = \'A\';\n\n💡 Tip: Use %d for int, %f for float, %lf for double, and %c for char inside printf().\n💡 Tip: Give variables meaningful names — age is better than a, studentScore is better than s.\n\n⚠️ Common Mistake: Using a variable before giving it a value. It will contain garbage data and produce unexpected results.',
            codeExamples: [
              {
                title: '1. Declaring and printing variables',
                code: '#include <stdio.h>\n\nint main() {\n    int age = 25;           // whole number\n    float height = 5.9;     // decimal (6 digits precision)\n    double pi = 3.14159265; // decimal (15 digits precision)\n    char grade = \'A\';       // single character\n\n    printf("Age: %d\\n", age);\n    printf("Height: %.1f\\n", height);\n    printf("Pi: %.8lf\\n", pi);\n    printf("Grade: %c\\n", grade);\n    return 0;\n}'
              },
              {
                title: '2. Different data types and their sizes',
                code: '#include <stdio.h>\n\nint main() {\n    // sizeof() tells you how many bytes a type uses\n    printf("int    = %lu bytes\\n", sizeof(int));\n    printf("float  = %lu bytes\\n", sizeof(float));\n    printf("double = %lu bytes\\n", sizeof(double));\n    printf("char   = %lu bytes\\n", sizeof(char));\n    return 0;\n}'
              },
              {
                title: '3. Getting input from the user',
                code: '#include <stdio.h>\n\nint main() {\n    int age;\n    char name[50];  // a string is an array of chars\n\n    printf("Enter your name: ");\n    scanf("%s", name);   // read a word into name\n\n    printf("Enter your age: ");\n    scanf("%d", &age);   // & means "store value at this address"\n\n    printf("Hello %s, you are %d years old!\\n", name, age);\n    return 0;\n}'
              }
            ]
          },
          {
            id: 3,
            title: 'Operators & Expressions',
            duration: '25 min',
            notes: 'Think of operators like the symbols on a calculator — plus, minus, multiply, divide. In C, operators let you do math, compare values, and combine conditions to make decisions.\n\n📌 Key Points:\n• Arithmetic operators: + (add), - (subtract), * (multiply), / (divide), % (remainder/modulo)\n• Comparison operators: == (equal), != (not equal), < (less than), > (greater than), <= , >=\n• Logical operators: && (AND — both must be true), || (OR — at least one true), ! (NOT — flips true/false)\n• Assignment operators: = (assign), += (add and assign), -= , *= , /=\n• Integer division in C truncates: 7 / 2 gives 3, not 3.5\n• The % operator gives the remainder: 7 % 2 gives 1\n\n🔑 Syntax:\n  int result = 10 + 5;    // 15\n  int rem    = 10 % 3;    // 1\n  int isEven = (num % 2 == 0);  // 1 (true) or 0 (false)\n\n💡 Tip: To get a decimal result from integer division, cast one number: (float)7 / 2 gives 3.5.\n💡 Tip: Use parentheses to make complex expressions clearer: (a + b) * c instead of a + b * c.\n\n⚠️ Common Mistake: Writing = instead of == in a comparison. if (x = 5) always sets x to 5 and is always true — a very sneaky bug.',
            codeExamples: [
              {
                title: '1. Arithmetic operators',
                code: '#include <stdio.h>\n\nint main() {\n    int a = 10, b = 3;\n\n    printf("a + b = %d\\n", a + b);  // 13\n    printf("a - b = %d\\n", a - b);  // 7\n    printf("a * b = %d\\n", a * b);  // 30\n    printf("a / b = %d\\n", a / b);  // 3  (integer division!)\n    printf("a %% b = %d\\n", a % b); // 1  (remainder)\n\n    // Float division\n    printf("a / b (float) = %.2f\\n", (float)a / b); // 3.33\n    return 0;\n}'
              },
              {
                title: '2. Comparison and logical operators',
                code: '#include <stdio.h>\n\nint main() {\n    int x = 8;\n\n    // Comparison — returns 1 (true) or 0 (false)\n    printf("x > 5:  %d\\n", x > 5);   // 1\n    printf("x == 9: %d\\n", x == 9);  // 0\n    printf("x != 9: %d\\n", x != 9);  // 1\n\n    // Logical operators\n    printf("x > 5 && x < 10: %d\\n", x > 5 && x < 10); // 1 (both true)\n    printf("x < 5 || x > 7:  %d\\n", x < 5 || x > 7);  // 1 (one is true)\n    return 0;\n}'
              },
              {
                title: '3. Assignment operators',
                code: '#include <stdio.h>\n\nint main() {\n    int score = 100;\n\n    score += 10;  // same as: score = score + 10\n    printf("After += 10: %d\\n", score); // 110\n\n    score -= 20;\n    printf("After -= 20: %d\\n", score); // 90\n\n    score *= 2;\n    printf("After *= 2:  %d\\n", score); // 180\n\n    score /= 3;\n    printf("After /= 3:  %d\\n", score); // 60\n\n    score++; // increment by 1\n    printf("After ++:    %d\\n", score); // 61\n    return 0;\n}'
              }
            ]
          },
          {
            id: 4,
            title: 'Control Flow: if/else',
            duration: '20 min',
            notes: 'Think of control flow like a road with forks — your program decides which path to take based on conditions. If something is true, go left. Otherwise, go right. This is how programs make decisions.\n\n📌 Key Points:\n• if runs a block of code only when the condition is true\n• else if checks another condition when the first was false\n• else runs when no condition above it was true\n• switch is cleaner than many else-if blocks when checking one variable against exact values\n• Conditions produce 1 (true) or 0 (false) — any non-zero value is considered true in C\n• Curly braces {} group multiple statements into one block\n\n🔑 Syntax:\n  if (condition) {\n      // runs when condition is true\n  } else if (otherCondition) {\n      // runs when otherCondition is true\n  } else {\n      // runs when nothing above was true\n  }\n\n💡 Tip: Always use curly braces {} even for single-line if bodies. Skipping them is a common source of bugs.\n💡 Tip: The ternary operator is a one-line shortcut: result = (a > b) ? a : b;\n\n⚠️ Common Mistake: Forgetting break inside a switch case causes "fall-through" — it keeps executing into the next case.',
            codeExamples: [
              {
                title: '1. Basic if / else if / else',
                code: '#include <stdio.h>\n\nint main() {\n    int score = 85;\n\n    if (score >= 90) {\n        printf("Grade: A\\n");\n    } else if (score >= 80) {\n        printf("Grade: B\\n");  // this runs\n    } else if (score >= 70) {\n        printf("Grade: C\\n");\n    } else {\n        printf("Grade: F\\n");\n    }\n    return 0;\n}'
              },
              {
                title: '2. switch statement',
                code: '#include <stdio.h>\n\nint main() {\n    int day = 3;\n\n    switch (day) {\n        case 1:\n            printf("Monday\\n");\n            break;  // IMPORTANT: stop here\n        case 2:\n            printf("Tuesday\\n");\n            break;\n        case 3:\n            printf("Wednesday\\n");  // this runs\n            break;\n        default:\n            printf("Other day\\n\");  // runs if no case matched\n    }\n    return 0;\n}'
              },
              {
                title: '3. Ternary operator (short if/else)',
                code: '#include <stdio.h>\n\nint main() {\n    int num = 7;\n\n    // condition ? value_if_true : value_if_false\n    char *result = (num % 2 == 0) ? "even" : "odd";\n    printf("%d is %s\\n", num, result);  // 7 is odd\n\n    int a = 15, b = 8;\n    int max = (a > b) ? a : b;\n    printf("Max is: %d\\n", max);  // Max is: 15\n    return 0;\n}'
              }
            ]
          },
          {
            id: 5,
            title: 'Loops: for, while, do-while',
            duration: '30 min',
            notes: 'Think of a loop like setting an alarm to ring every morning — it repeats an action until a condition says "stop." Without loops, you would have to write the same code hundreds of times.\n\n📌 Key Points:\n• for loop — best when you know exactly how many times to repeat\n• while loop — repeats as long as a condition is true; checks BEFORE running the body\n• do-while loop — always runs at least once; checks the condition AFTER\n• break — immediately exits the loop\n• continue — skips the rest of the current iteration and jumps to the next one\n• An infinite loop runs forever if the condition never becomes false — be careful!\n\n🔑 Syntax:\n  for (initialization; condition; update) { body }\n  while (condition) { body }\n  do { body } while (condition);\n\n💡 Tip: The three parts of a for loop: int i = 0 (start), i < 10 (when to stop), i++ (how to step).\n💡 Tip: Use for when you know the count; use while when you don\'t.\n\n⚠️ Common Mistake: Forgetting to update the loop variable (like i++) causes an infinite loop that freezes your program.',
            codeExamples: [
              {
                title: '1. for loop',
                code: '#include <stdio.h>\n\nint main() {\n    // Print numbers 1 to 5\n    for (int i = 1; i <= 5; i++) {\n        printf("%d ", i);\n    }\n    printf("\\n");  // Output: 1 2 3 4 5\n\n    // Count down\n    for (int i = 5; i >= 1; i--) {\n        printf("%d ", i);\n    }\n    printf("\\n");  // Output: 5 4 3 2 1\n    return 0;\n}'
              },
              {
                title: '2. while loop',
                code: '#include <stdio.h>\n\nint main() {\n    int n = 1;\n\n    // Double n until it exceeds 100\n    while (n <= 100) {\n        printf("%d ", n);\n        n *= 2;  // must update n or this runs forever!\n    }\n    printf("\\n");  // Output: 1 2 4 8 16 32 64\n    return 0;\n}'
              },
              {
                title: '3. do-while loop',
                code: '#include <stdio.h>\n\nint main() {\n    int choice;\n\n    // do-while always runs the body at least once\n    do {\n        printf("Enter a number between 1 and 10: ");\n        scanf("%d", &choice);\n    } while (choice < 1 || choice > 10);  // repeat if invalid\n\n    printf("You entered: %d\\n", choice);\n    return 0;\n}'
              },
              {
                title: '4. Nested loops',
                code: '#include <stdio.h>\n\nint main() {\n    // Print a multiplication table (3x3)\n    for (int i = 1; i <= 3; i++) {         // outer loop = rows\n        for (int j = 1; j <= 3; j++) {     // inner loop = columns\n            printf("%d\\t", i * j);\n        }\n        printf("\\n");  // new line after each row\n    }\n    // Output:\n    // 1  2  3\n    // 2  4  6\n    // 3  6  9\n    return 0;\n}'
              }
            ]
          },
          {
            id: 6,
            title: 'Functions & Scope',
            duration: '35 min',
            notes: 'Think of a function like a recipe — you write it once, give it a name, and then call it whenever you need it without rewriting the steps. Functions make code reusable, organized, and easier to fix.\n\n📌 Key Points:\n• A function declaration tells the compiler the function exists (also called a prototype)\n• A function definition contains the actual code body\n• Parameters are the inputs a function accepts\n• The return value is what the function sends back to the caller\n• void means the function returns nothing\n• Scope — a variable only exists inside the block where it was declared\n• Local variables disappear when the function ends\n• Global variables exist for the entire program (use sparingly)\n\n🔑 Syntax:\n  returnType functionName(paramType paramName) {\n      // body\n      return value;\n  }\n\n💡 Tip: Keep functions short and focused — each function should do one thing well.\n💡 Tip: If your function does not return a value, use void as the return type.\n\n⚠️ Common Mistake: Calling a function before declaring it. Always define functions above main() or use a prototype at the top.',
            codeExamples: [
              {
                title: '1. Basic function with no return value',
                code: '#include <stdio.h>\n\n// Function that prints a greeting — returns nothing (void)\nvoid greet(char name[]) {\n    printf("Hello, %s! Welcome to C.\\n", name);\n}\n\nint main() {\n    greet("Alice");  // call the function\n    greet("Bob");\n    return 0;\n}'
              },
              {
                title: '2. Function with return value',
                code: '#include <stdio.h>\n\n// Function that adds two numbers and returns the result\nint add(int a, int b) {\n    return a + b;  // send result back to the caller\n}\n\nint main() {\n    int result = add(5, 3);      // store the returned value\n    printf("5 + 3 = %d\\n", result);  // 8\n    printf("10 + 7 = %d\\n", add(10, 7));  // 17\n    return 0;\n}'
              },
              {
                title: '3. Multiple parameters and function prototypes',
                code: '#include <stdio.h>\n\n// Prototype declared above main — body defined below\nfloat average(int a, int b, int c);\n\nint main() {\n    float avg = average(80, 90, 85);\n    printf("Average: %.2f\\n", avg);  // Average: 85.00\n    return 0;\n}\n\n// Function definition below main\nfloat average(int a, int b, int c) {\n    return (a + b + c) / 3.0;  // 3.0 forces float division\n}'
              }
            ]
          }
        ]
      },
      {
        level: 'intermediate',
        title: 'Pointers & Memory',
        lessons: [
          {
            id: 7,
            title: 'Arrays & Strings',
            duration: '40 min',
            notes: 'Think of an array like a row of numbered lockers — each locker holds one value, and you access it by its number (the index). All lockers are the same type and sit side by side in memory.\n\n📌 Key Points:\n• Arrays are zero-indexed: the first element is at index 0, not 1\n• Array size is fixed at declaration — you cannot resize it later\n• Accessing an index beyond the array size causes undefined behaviour (a very dangerous bug)\n• Strings in C are arrays of char that must end with the null terminator \'\\0\'\n• The string.h library provides helpful string functions\n• Common string functions: strlen() (length), strcpy() (copy), strcmp() (compare), strcat() (concatenate)\n\n🔑 Syntax:\n  int nums[5] = {10, 20, 30, 40, 50};\n  char name[] = "Alice";  // automatically adds \'\\0\' at the end\n\n💡 Tip: char name[] = "Alice" is easier than char name[6] = {\'A\',\'l\',\'i\',\'c\',\'e\',\'\\0\'}.\n💡 Tip: Use a for loop to process all elements: for (int i = 0; i < size; i++).\n\n⚠️ Common Mistake: Accessing arr[5] on a 5-element array. Valid indices are 0 through 4 — arr[5] reads memory outside the array.',
            codeExamples: [
              {
                title: '1. Declaring and accessing arrays',
                code: '#include <stdio.h>\n\nint main() {\n    int scores[5] = {85, 92, 78, 96, 88};\n\n    // Access individual elements\n    printf("First score: %d\\n", scores[0]);  // 85\n    printf("Third score: %d\\n", scores[2]);  // 78\n\n    // Loop through all elements\n    int sum = 0;\n    for (int i = 0; i < 5; i++) {\n        sum += scores[i];\n    }\n    printf("Average: %.1f\\n", (float)sum / 5);  // 87.8\n    return 0;\n}'
              },
              {
                title: '2. Strings in C',
                code: '#include <stdio.h>\n#include <string.h>  // for strlen, strcpy, etc.\n\nint main() {\n    char name[] = "CodeLearn";  // \'\\0\' added automatically\n\n    printf("Name: %s\\n", name);\n    printf("Length: %lu\\n", strlen(name));  // 9\n\n    // Copy a string\n    char copy[20];\n    strcpy(copy, name);\n    printf("Copy: %s\\n", copy);\n\n    // Compare strings (0 = equal)\n    if (strcmp(name, copy) == 0) {\n        printf("They are equal!\\n");\n    }\n    return 0;\n}'
              },
              {
                title: '3. 2D arrays (grid of values)',
                code: '#include <stdio.h>\n\nint main() {\n    // 2D array: 3 rows, 3 columns\n    int grid[3][3] = {\n        {1, 2, 3},\n        {4, 5, 6},\n        {7, 8, 9}\n    };\n\n    // Print the grid using nested loops\n    for (int row = 0; row < 3; row++) {\n        for (int col = 0; col < 3; col++) {\n            printf("%d ", grid[row][col]);\n        }\n        printf("\\n");\n    }\n    return 0;\n}'
              }
            ]
          },
          {
            id: 8,
            title: 'Pointers Deep Dive',
            duration: '45 min',
            notes: 'Think of a pointer like a sticky note that has an address written on it — not the actual house, but directions to find it. A pointer stores the memory address of another variable, not the value itself.\n\n📌 Key Points:\n• Every variable is stored at a specific memory address (a number like 0x7ffd4a2b)\n• The & operator gives you the address of a variable: &x\n• The * operator in a declaration means "this is a pointer": int *ptr\n• The * operator on an existing pointer "dereferences" it — gets the value at that address: *ptr\n• A NULL pointer points to nothing — always check for NULL before using a pointer\n• Uninitialized pointers point to random memory — always initialize them\n\n🔑 Syntax:\n  int x = 42;\n  int *ptr = &x;   // ptr holds the address of x\n  *ptr = 100;      // changes x to 100 via the pointer\n\n💡 Tip: Read int *ptr as "ptr is a pointer to an int."\n💡 Tip: Pointers are how C passes large data to functions without copying it — very efficient.\n\n⚠️ Common Mistake: Dereferencing an uninitialized or NULL pointer causes a segmentation fault (program crash). Always initialize pointers.',
            codeExamples: [
              {
                title: '1. Basic pointer usage',
                code: '#include <stdio.h>\n\nint main() {\n    int x = 42;\n    int *ptr = &x;  // ptr stores the address of x\n\n    printf("Value of x:       %d\\n", x);      // 42\n    printf("Address of x:     %p\\n", &x);     // e.g. 0x7ffd...\n    printf("Value via ptr:    %d\\n", *ptr);   // 42 (dereference)\n    printf("Address in ptr:   %p\\n", ptr);    // same as &x\n\n    // Change x through the pointer\n    *ptr = 100;\n    printf("x is now: %d\\n", x);  // 100\n    return 0;\n}'
              },
              {
                title: '2. Pointers and functions (pass by reference)',
                code: '#include <stdio.h>\n\n// Without pointer: original values unchanged\nvoid trySwap(int a, int b) {\n    int temp = a; a = b; b = temp;  // only copies are swapped\n}\n\n// With pointer: original values ARE changed\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main() {\n    int x = 5, y = 10;\n    swap(&x, &y);         // pass addresses\n    printf("x=%d, y=%d\\n", x, y);  // x=10, y=5\n    return 0;\n}'
              },
              {
                title: '3. Pointers and arrays',
                code: '#include <stdio.h>\n\nint main() {\n    int arr[4] = {10, 20, 30, 40};\n    int *ptr = arr;  // array name is a pointer to first element\n\n    printf("arr[0] = %d\\n", *ptr);      // 10\n    printf("arr[1] = %d\\n", *(ptr+1));  // 20  (pointer arithmetic)\n    printf("arr[2] = %d\\n", *(ptr+2));  // 30\n    printf("arr[3] = %d\\n", *(ptr+3));  // 40\n    return 0;\n}'
              }
            ]
          },
          {
            id: 9,
            title: 'Structures & Unions',
            duration: '40 min',
            notes: 'Think of a struct like a form you fill in — a student registration form has fields for name, age, and GPA all grouped together. A struct lets you create your own custom data type that groups related variables.\n\n📌 Key Points:\n• struct groups variables of different types under one name\n• Access members with the dot operator: student.name\n• Access members via a pointer with the arrow operator: ptr->name\n• typedef lets you avoid writing "struct" every time you use the type\n• Structures can be nested — a struct can contain another struct\n• Unions are like structs but all members share the same memory — only one is active at a time (saves memory)\n\n🔑 Syntax:\n  struct Student { char name[50]; int age; float gpa; };\n  struct Student s = {"Alice", 20, 3.8};\n  printf("%s", s.name);\n\n💡 Tip: Use typedef struct to create cleaner type names: typedef struct { ... } Student;\n💡 Tip: Use structs to model real-world things — a Book, a Product, a Point in 2D space.\n\n⚠️ Common Mistake: Using -> with a struct variable (not a pointer). Use . for variables and -> for pointers.',
            codeExamples: [
              {
                title: '1. Defining and using a struct',
                code: '#include <stdio.h>\n\n// Define the Student type\nstruct Student {\n    char name[50];\n    int age;\n    float gpa;\n};\n\nint main() {\n    // Create a Student variable\n    struct Student s1 = {"Alice", 20, 3.8};\n\n    // Access fields with dot operator\n    printf("Name: %s\\n", s1.name);\n    printf("Age:  %d\\n", s1.age);\n    printf("GPA:  %.1f\\n", s1.gpa);\n    return 0;\n}'
              },
              {
                title: '2. typedef for cleaner syntax',
                code: '#include <stdio.h>\n#include <string.h>\n\n// typedef removes the need to write "struct" each time\ntypedef struct {\n    char brand[30];\n    int year;\n    float price;\n} Car;\n\nint main() {\n    Car myCar;  // no need to write "struct Car"\n    strcpy(myCar.brand, "Toyota");\n    myCar.year  = 2023;\n    myCar.price = 28500.00;\n\n    printf("%s (%d) - $%.2f\\n", myCar.brand, myCar.year, myCar.price);\n    return 0;\n}'
              },
              {
                title: '3. Struct pointer and arrow operator',
                code: '#include <stdio.h>\n\ntypedef struct {\n    char name[50];\n    int score;\n} Player;\n\nvoid printPlayer(Player *p) {   // receive pointer to Player\n    printf("Player: %s\\n", p->name);   // arrow for pointer\n    printf("Score:  %d\\n", p->score);\n}\n\nint main() {\n    Player p1 = {"Hero", 9500};\n    printPlayer(&p1);  // pass address of p1\n    return 0;\n}'
              }
            ]
          },
          {
            id: 10,
            title: 'Dynamic Memory',
            duration: '50 min',
            notes: 'Think of dynamic memory like renting storage space — you request it when you need it and return it when you\'re done. Static arrays are like buying a fixed-size shelf; dynamic memory lets you get exactly the size you need at runtime.\n\n📌 Key Points:\n• malloc(size) allocates a block of raw bytes and returns a pointer to it\n• calloc(n, size) allocates n elements of given size and initializes all bytes to zero\n• realloc(ptr, newSize) resizes an existing allocation\n• free(ptr) releases the memory back to the operating system\n• Always check if malloc returns NULL — it means the allocation failed\n• After free(), set the pointer to NULL to avoid using it accidentally\n• Memory that is not freed is called a memory leak\n\n🔑 Syntax:\n  int *arr = malloc(5 * sizeof(int));\n  if (arr == NULL) { /* handle error */ }\n  // use arr...\n  free(arr);\n  arr = NULL;\n\n💡 Tip: Always multiply by sizeof(type) — malloc(5 * sizeof(int)) not malloc(5).\n💡 Tip: Every malloc/calloc must have exactly one matching free().\n\n⚠️ Common Mistake: Forgetting to call free() causes a memory leak. In long-running programs the application will eventually run out of RAM.',
            codeExamples: [
              {
                title: '1. malloc — allocate an array at runtime',
                code: '#include <stdio.h>\n#include <stdlib.h>  // for malloc, free\n\nint main() {\n    int n = 5;\n\n    // Allocate array of n integers\n    int *arr = malloc(n * sizeof(int));\n    if (arr == NULL) {\n        printf("Memory allocation failed!\\n");\n        return 1;\n    }\n\n    // Fill and print\n    for (int i = 0; i < n; i++) arr[i] = i * 10;\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");  // 0 10 20 30 40\n\n    free(arr);   // release memory\n    arr = NULL;  // prevent dangling pointer\n    return 0;\n}'
              },
              {
                title: '2. calloc — allocate and zero-initialize',
                code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    // calloc: 5 elements, each sizeof(int) bytes, all set to 0\n    int *arr = calloc(5, sizeof(int));\n\n    // All values are guaranteed to be 0\n    for (int i = 0; i < 5; i++) {\n        printf("%d ", arr[i]);  // 0 0 0 0 0\n    }\n    printf("\\n");\n\n    free(arr);\n    return 0;\n}'
              },
              {
                title: '3. realloc — resize an allocation',
                code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *arr = malloc(3 * sizeof(int));\n    arr[0] = 1; arr[1] = 2; arr[2] = 3;\n\n    // Resize to hold 6 integers\n    arr = realloc(arr, 6 * sizeof(int));\n    arr[3] = 4; arr[4] = 5; arr[5] = 6;\n\n    for (int i = 0; i < 6; i++) printf("%d ", arr[i]);\n    printf("\\n");  // 1 2 3 4 5 6\n\n    free(arr);\n    return 0;\n}'
              }
            ]
          }
        ]
      },
      {
        level: 'advanced',
        title: 'Data Structures & Algorithms',
        lessons: [
          {
            id: 11,
            title: 'Linked Lists',
            duration: '60 min',
            notes: 'Think of a linked list like a treasure hunt — each clue (node) tells you the location of the next clue. Unlike arrays, nodes do not need to be next to each other in memory; each one stores the address of the next.\n\n📌 Key Points:\n• Each node contains data and a pointer to the next node\n• The last node\'s next pointer is NULL (end of list)\n• Insertion at the head is O(1) — very fast\n• Searching requires walking the whole list — O(n)\n• Singly linked: each node points to the next only\n• Doubly linked: each node points to next AND previous\n• Circular: the last node points back to the head\n\n🔑 Syntax:\n  struct Node { int data; struct Node *next; };\n\n💡 Tip: Always update pointers carefully during insertion/deletion — drawing the pointer changes on paper helps.\n💡 Tip: When deleting nodes, free each one individually as you traverse the list.\n\n⚠️ Common Mistake: Forgetting to free all nodes causes a memory leak. Walk the list and free each node before freeing the head.',
            codeExamples: [
              {
                title: '1. Node structure and insert at head',
                code: '#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *next;\n};\n\nvoid insertHead(struct Node **head, int data) {\n    struct Node *newNode = malloc(sizeof(struct Node));\n    newNode->data = data;\n    newNode->next = *head;  // new node points to old head\n    *head = newNode;        // head now points to new node\n}\n\nint main() {\n    struct Node *head = NULL;\n    insertHead(&head, 30);\n    insertHead(&head, 20);\n    insertHead(&head, 10);\n    // List: 10 -> 20 -> 30 -> NULL\n    return 0;\n}'
              },
              {
                title: '2. Traversing and printing a linked list',
                code: '#include <stdio.h>\n\nstruct Node { int data; struct Node *next; };\n\nvoid printList(struct Node *head) {\n    struct Node *curr = head;\n    while (curr != NULL) {\n        printf("%d", curr->data);\n        if (curr->next) printf(" -> ");\n        curr = curr->next;  // move to next node\n    }\n    printf(" -> NULL\\n");\n}'
              },
              {
                title: '3. Freeing a linked list',
                code: '#include <stdlib.h>\n\nstruct Node { int data; struct Node *next; };\n\nvoid freeList(struct Node *head) {\n    struct Node *curr = head;\n    while (curr != NULL) {\n        struct Node *next = curr->next;  // save next before freeing\n        free(curr);                       // free current node\n        curr = next;                      // move to saved next\n    }\n}'
              }
            ]
          },
          {
            id: 12,
            title: 'Stack & Queue Implementation',
            duration: '55 min',
            notes: 'Think of a stack like a pile of plates — you can only add or remove from the top. A queue is like a line at a ticket counter — the first person in is the first person served.\n\n📌 Key Points:\n• Stack is LIFO — Last In, First Out\n• Stack operations: push (add to top), pop (remove from top), peek (view top)\n• Queue is FIFO — First In, First Out\n• Queue operations: enqueue (add to back), dequeue (remove from front)\n• Stacks are used in: function call stack, undo/redo, expression evaluation, browser history\n• Queues are used in: task scheduling, BFS graph traversal, printer spools\n• Both can be implemented with arrays (fixed size) or linked lists (dynamic)\n\n🔑 Syntax (array stack):\n  int stack[MAX]; int top = -1;\n  push: stack[++top] = x;\n  pop:  return stack[top--];\n\n💡 Tip: Check for overflow (stack full) before push and underflow (stack empty) before pop.\n\n⚠️ Common Mistake: Popping from an empty stack or pushing to a full stack causes undefined behaviour.',
            codeExamples: [
              {
                title: '1. Stack using an array',
                code: '#include <stdio.h>\n#define MAX 100\n\nint stack[MAX];\nint top = -1;\n\nvoid push(int x) {\n    if (top == MAX - 1) { printf("Stack overflow!\\n"); return; }\n    stack[++top] = x;\n}\n\nint pop() {\n    if (top == -1) { printf("Stack underflow!\\n"); return -1; }\n    return stack[top--];\n}\n\nint peek() { return stack[top]; }\n\nint main() {\n    push(10); push(20); push(30);\n    printf("Top: %d\\n", peek());  // 30\n    printf("Pop: %d\\n", pop());   // 30\n    printf("Pop: %d\\n", pop());   // 20\n    return 0;\n}'
              },
              {
                title: '2. Queue using an array',
                code: '#include <stdio.h>\n#define MAX 100\n\nint queue[MAX];\nint front = 0, rear = 0;\n\nvoid enqueue(int x) {\n    if (rear == MAX) { printf("Queue full!\\n"); return; }\n    queue[rear++] = x;\n}\n\nint dequeue() {\n    if (front == rear) { printf("Queue empty!\\n"); return -1; }\n    return queue[front++];\n}\n\nint main() {\n    enqueue(10); enqueue(20); enqueue(30);\n    printf("%d\\n", dequeue());  // 10 (first in, first out)\n    printf("%d\\n", dequeue());  // 20\n    return 0;\n}'
              }
            ]
          },
          {
            id: 13,
            title: 'File I/O Operations',
            duration: '45 min',
            notes: 'Think of file I/O like saving a game — without it, all your data disappears when the program closes. File I/O lets your program read from and write to files that persist on disk.\n\n📌 Key Points:\n• fopen() opens a file and returns a FILE pointer (NULL if it fails)\n• "r" opens for reading, "w" for writing (creates or overwrites), "a" for appending\n• fprintf() writes formatted text to a file (like printf but for files)\n• fscanf() reads formatted text from a file (like scanf)\n• fgets() reads a full line safely — safer than fscanf for strings\n• fclose() must always be called when you\'re done — it flushes and closes the file\n• Always check if fopen() returned NULL before using the file pointer\n\n🔑 Syntax:\n  FILE *fp = fopen("filename.txt", "w");\n  if (fp == NULL) { /* handle error */ }\n  fprintf(fp, "data");\n  fclose(fp);\n\n💡 Tip: Use "a" mode to add to an existing file without erasing its contents.\n💡 Tip: fgets(buffer, size, file) reads at most size-1 characters — safe against buffer overflow.\n\n⚠️ Common Mistake: Not checking if fopen() returned NULL. If the file cannot be opened, any use of the pointer will crash the program.',
            codeExamples: [
              {
                title: '1. Writing to a file',
                code: '#include <stdio.h>\n\nint main() {\n    FILE *fp = fopen("output.txt", "w");  // open for writing\n    if (fp == NULL) {\n        printf("Error: could not open file!\\n");\n        return 1;\n    }\n\n    fprintf(fp, "Hello, File!\\n");\n    fprintf(fp, "Student: %s, Score: %d\\n", "Alice", 95);\n\n    fclose(fp);  // always close!\n    printf("File written successfully.\\n");\n    return 0;\n}'
              },
              {
                title: '2. Reading from a file',
                code: '#include <stdio.h>\n\nint main() {\n    FILE *fp = fopen("output.txt", "r");  // open for reading\n    if (fp == NULL) {\n        printf("File not found!\\n");\n        return 1;\n    }\n\n    char line[200];\n    while (fgets(line, sizeof(line), fp) != NULL) {\n        printf("%s", line);  // print each line\n    }\n\n    fclose(fp);\n    return 0;\n}'
              },
              {
                title: '3. Appending to an existing file',
                code: '#include <stdio.h>\n\nint main() {\n    // "a" mode adds to the END — does not overwrite\n    FILE *fp = fopen("log.txt", "a");\n    if (!fp) return 1;\n\n    fprintf(fp, "New log entry\\n");\n    fclose(fp);\n\n    printf("Entry added to log.txt\\n");\n    return 0;\n}'
              }
            ]
          },
          {
            id: 14,
            title: 'Sorting Algorithms',
            duration: '70 min',
            notes: 'Think of sorting algorithms like different strategies for tidying a messy bookshelf. Some strategies are simple but slow (pick each book one by one). Others are clever and fast (split books into two piles, sort each, then merge). Understanding the trade-offs makes you a better programmer.\n\n📌 Key Points:\n• Bubble Sort — O(n²) — repeatedly swap adjacent elements if out of order; simple but slow\n• Selection Sort — O(n²) — find the minimum each pass and put it in place\n• Insertion Sort — O(n²) — build sorted portion one element at a time; fast on nearly sorted data\n• Merge Sort — O(n log n) — divide array in half, sort each half, merge; very reliable\n• Quick Sort — O(n log n) average — pick a pivot, partition around it; fastest in practice\n• O(n²) becomes impractical for large datasets (100,000+ elements)\n\n🔑 Complexity summary:\n  Bubble/Selection/Insertion: O(n²) — slow for large n\n  Merge/Quick Sort: O(n log n) — fast for large n\n\n💡 Tip: For real projects, use C\'s built-in qsort() — it is already optimized.\n💡 Tip: Insertion sort is excellent for nearly-sorted arrays and small arrays (under 20 elements).\n\n⚠️ Common Mistake: Using Bubble Sort for large datasets — sorting 1 million items takes 1 trillion operations vs 20 million for Quick Sort.',
            codeExamples: [
              {
                title: '1. Bubble Sort',
                code: '#include <stdio.h>\n\nvoid bubbleSort(int arr[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - i - 1; j++) {\n            if (arr[j] > arr[j + 1]) {\n                // Swap adjacent elements\n                int temp = arr[j];\n                arr[j]   = arr[j + 1];\n                arr[j+1] = temp;\n            }\n        }\n    }\n}\n\nint main() {\n    int arr[] = {64, 34, 25, 12, 22};\n    bubbleSort(arr, 5);\n    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);\n    // Output: 12 22 25 34 64\n    return 0;\n}'
              },
              {
                title: '2. Selection Sort',
                code: '#include <stdio.h>\n\nvoid selectionSort(int arr[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int minIdx = i;  // assume current is minimum\n        for (int j = i + 1; j < n; j++) {\n            if (arr[j] < arr[minIdx]) minIdx = j;  // found smaller\n        }\n        // Swap minimum into position i\n        int temp = arr[i];\n        arr[i] = arr[minIdx];\n        arr[minIdx] = temp;\n    }\n}'
              },
              {
                title: '3. Using the built-in qsort()',
                code: '#include <stdio.h>\n#include <stdlib.h>\n\n// Comparator function required by qsort\nint compare(const void *a, const void *b) {\n    return (*(int*)a - *(int*)b);  // ascending order\n}\n\nint main() {\n    int arr[] = {50, 10, 40, 20, 30};\n    int n = 5;\n\n    qsort(arr, n, sizeof(int), compare);\n\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    // Output: 10 20 30 40 50\n    return 0;\n}'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'java',
    title: 'Java',
    description: 'Build robust, object-oriented applications with the most popular enterprise language in the world.',
    icon: '☕',
    color: '#f89820',
    gradient: 'linear-gradient(135deg, #f89820, #c05800)',
    lessonCount: 44,
    duration: '10 weeks',
    students: 12800,
    rating: 4.8,
    tags: ['OOP', 'Enterprise', 'Android'],
    curriculum: [
      {
        level: 'beginner',
        title: 'Java Basics',
        lessons: [
          {
            id: 1,
            title: 'Introduction to Java & Setup',
            duration: '15 min',
            notes: 'Think of Java like a universal electrical adapter — you write code once and it runs on any device (Windows, Mac, Linux, Android). This is called "Write Once, Run Anywhere." Java powers Android apps, banking systems, and large enterprise software worldwide.\n\n📌 Key Points:\n• Java code is compiled to bytecode, which runs on the Java Virtual Machine (JVM)\n• Every program needs a class, and the filename must exactly match the class name\n• Execution always starts in: public static void main(String[] args)\n• System.out.println() prints text and moves to the next line\n• Java is strongly typed — every variable must have a declared type\n• Statements end with a semicolon ;\n\n🔑 Syntax:\n  public class Hello {\n      public static void main(String[] args) {\n          System.out.println("Hello!");\n      }\n  }\n\n💡 Tip: Install JDK and VS Code with "Extension Pack for Java". Compile: javac Hello.java, Run: java Hello\n\n⚠️ Common Mistake: Filename must match class name exactly. Class Hello → file Hello.java (not hello.java).',
            codeExamples: [
              {
                title: '1. Hello World — first Java program',
                code: '// File must be named Hello.java\npublic class Hello {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n        System.out.println("Welcome to Java!");\n    }\n}'
              },
              {
                title: '2. print vs println vs printf',
                code: 'public class PrintDemo {\n    public static void main(String[] args) {\n        System.out.println("Adds newline at end");   // moves to next line\n        System.out.print("No newline — ");            // stays on same line\n        System.out.print("same line\\n");              // manual newline\n        System.out.printf("Name: %s, Age: %d%n", "Alice", 20); // formatted\n    }\n}'
              },
              {
                title: '3. Comments in Java',
                code: 'public class Comments {\n    public static void main(String[] args) {\n        // Single-line comment\n\n        /*\n         * Multi-line comment.\n         * Great for longer explanations.\n         */\n\n        /**\n         * Javadoc comment — generates documentation.\n         * IDEs show these as hover tooltips.\n         */\n\n        System.out.println("Comments make code readable!");\n    }\n}'
              }
            ]
          },
          {
            id: 2,
            title: 'Variables & Data Types',
            duration: '20 min',
            notes: 'Think of a variable like a labeled container — you tell Java what type of thing it holds, give it a name, and store a value. Java is strict: a decimal container cannot hold text, and an integer box cannot hold a fraction.\n\n📌 Key Points:\n• int — whole numbers (-2 billion to +2 billion)\n• long — very large whole numbers (use L suffix: 9000000L)\n• double — decimal numbers (most common for math)\n• boolean — only true or false\n• char — single character in single quotes: \'A\'\n• String — text in double quotes: "Hello" (it\'s a class, not a primitive)\n• final — makes a variable a constant (value cannot change)\n• var — Java 10+ lets the compiler infer the type automatically\n\n🔑 Syntax:\n  int age = 25;\n  double price = 9.99;\n  boolean active = true;\n  String name = "Alice";\n\n💡 Tip: Use .equals() to compare Strings, never ==. The == operator checks if two variables point to the same object, not if the text is the same.\n\n⚠️ Common Mistake: String comparison with == often returns false even when text is identical. Always use str1.equals(str2).',
            codeExamples: [
              {
                title: '1. Primitive data types',
                code: 'public class DataTypes {\n    public static void main(String[] args) {\n        int    age    = 25;           // whole number\n        long   bigNum = 9_000_000L;   // large number (L suffix)\n        double price  = 19.99;        // decimal (most common)\n        float  temp   = 36.6f;        // less precise decimal (f suffix)\n        boolean done  = false;        // true or false only\n        char   letter = \'J\';          // single character\n\n        System.out.println("Age:    " + age);\n        System.out.println("Price:  " + price);\n        System.out.println("Done:   " + done);\n        System.out.println("Letter: " + letter);\n    }\n}'
              },
              {
                title: '2. Strings and common methods',
                code: 'public class StringDemo {\n    public static void main(String[] args) {\n        String name = "CodeLearn";\n\n        System.out.println(name.length());          // 9\n        System.out.println(name.toUpperCase());     // CODELEARN\n        System.out.println(name.toLowerCase());     // codelearn\n        System.out.println(name.charAt(0));         // C\n        System.out.println(name.contains("Code")); // true\n        System.out.println(name.replace("Code","Learn")); // LearnLearn\n        System.out.println(name.substring(0, 4));  // Code\n\n        // ALWAYS use .equals() for String comparison\n        String a = "hello", b = "hello";\n        System.out.println(a.equals(b));  // true (CORRECT!)\n        System.out.println(a == b);       // may be false (WRONG!)\n    }\n}'
              },
              {
                title: '3. Type casting (converting between types)',
                code: 'public class Casting {\n    public static void main(String[] args) {\n        // Widening — automatic (small type to bigger type)\n        int i = 42;\n        double d = i;           // int becomes double automatically\n        System.out.println(d); // 42.0\n\n        // Narrowing — manual cast (may lose data!)\n        double pi = 3.14159;\n        int piInt = (int) pi;  // decimal part is chopped off\n        System.out.println(piInt); // 3\n\n        // String <-> number conversions\n        String s = "100";\n        int num = Integer.parseInt(s);\n        System.out.println(num + 50); // 150\n\n        String back = String.valueOf(42);\n        System.out.println(back + "px"); // 42px\n    }\n}'
              }
            ]
          },
          {
            id: 3,
            title: 'Control Flow: if / else / switch',
            duration: '20 min',
            notes: 'Control flow is how your program makes decisions — like a GPS that recalculates the route when there is traffic. Java evaluates a condition and takes different paths based on whether it is true or false.\n\n📌 Key Points:\n• if runs a block when the condition is true\n• else if chains additional checks\n• else is the final fallback when nothing else matched\n• switch is cleaner than many else-if chains when comparing one variable to exact values\n• break inside switch stops running into the next case (fall-through)\n• Ternary operator: result = condition ? valueIfTrue : valueIfFalse;\n• Java conditions MUST be boolean — unlike C, Java won\'t accept if (1)\n\n🔑 Syntax:\n  if (x > 0) { } else if (x == 0) { } else { }\n  switch (value) { case 1: ...; break; default: ...; }\n\n💡 Tip: Java 14+ switch expressions use -> and need no break — cleaner and safer.\n\n⚠️ Common Mistake: Forgetting break in a classic switch causes fall-through — execution continues into every case below.',
            codeExamples: [
              {
                title: '1. if / else if / else',
                code: 'public class Grades {\n    public static void main(String[] args) {\n        int score = 82;\n\n        if (score >= 90) {\n            System.out.println("Grade: A");\n        } else if (score >= 80) {\n            System.out.println("Grade: B");  // this runs\n        } else if (score >= 70) {\n            System.out.println("Grade: C");\n        } else {\n            System.out.println("Grade: F");\n        }\n    }\n}'
              },
              {
                title: '2. switch statement (classic)',
                code: 'public class DayName {\n    public static void main(String[] args) {\n        int day = 3;\n\n        switch (day) {\n            case 1: System.out.println("Monday");    break;\n            case 2: System.out.println("Tuesday");   break;\n            case 3: System.out.println("Wednesday"); break;  // runs\n            case 4: System.out.println("Thursday");  break;\n            case 5: System.out.println("Friday");    break;\n            default: System.out.println("Weekend");\n        }\n    }\n}'
              },
              {
                title: '3. switch expression (Java 14+) and ternary',
                code: 'public class ModernSwitch {\n    public static void main(String[] args) {\n        String season = "WINTER";\n\n        // Arrow syntax — no break, no fall-through\n        String desc = switch (season) {\n            case "SPRING" -> "Flowers bloom";\n            case "SUMMER" -> "Hot and sunny";\n            case "FALL"   -> "Leaves fall";\n            case "WINTER" -> "Cold and snowy";  // matches\n            default       -> "Unknown";\n        };\n        System.out.println(desc); // Cold and snowy\n\n        // Ternary: condition ? ifTrue : ifFalse\n        int score = 75;\n        String pass = (score >= 50) ? "Pass" : "Fail";\n        System.out.println(pass); // Pass\n    }\n}'
              }
            ]
          },
          {
            id: 4,
            title: 'Loops: for, while, do-while, for-each',
            duration: '30 min',
            notes: 'A loop is like a washing machine cycle — it repeats the same process until the job is done. Without loops you\'d have to write the same code hundreds of times. Java gives you four loop styles for different situations.\n\n📌 Key Points:\n• for loop — best when you know the exact number of repetitions\n• while loop — repeats as long as a condition is true; checks condition first\n• do-while loop — always runs at least once; checks condition after the body\n• for-each loop — cleanest way to visit every element in an array or collection\n• break — exits the loop immediately\n• continue — skips to the next iteration\n• Nested loops: a loop inside another loop (useful for grids and tables)\n\n🔑 Syntax:\n  for (int i = 0; i < n; i++) { }\n  while (condition) { }\n  do { } while (condition);\n  for (Type item : collection) { }\n\n💡 Tip: For-each is the safest loop — no index to get wrong, no off-by-one errors.\n\n⚠️ Common Mistake: Missing i++ in a while loop creates an infinite loop that freezes your program.',
            codeExamples: [
              {
                title: '1. for loop',
                code: 'public class ForLoop {\n    public static void main(String[] args) {\n        // Print 1 to 5\n        for (int i = 1; i <= 5; i++) {\n            System.out.print(i + " ");\n        }\n        System.out.println(); // 1 2 3 4 5\n\n        // Count down from 5\n        for (int i = 5; i >= 1; i--) {\n            System.out.print(i + " ");\n        }\n        System.out.println(); // 5 4 3 2 1\n\n        // Sum of 1 to 100\n        int sum = 0;\n        for (int i = 1; i <= 100; i++) sum += i;\n        System.out.println("Sum: " + sum); // 5050\n    }\n}'
              },
              {
                title: '2. while loop',
                code: 'public class WhileLoop {\n    public static void main(String[] args) {\n        // Double a number until it exceeds 1000\n        int n = 1;\n        while (n <= 1000) {\n            System.out.print(n + " ");\n            n *= 2;  // MUST update n or loop runs forever!\n        }\n        System.out.println();\n        // 1 2 4 8 16 32 64 128 256 512\n    }\n}'
              },
              {
                title: '3. do-while loop',
                code: 'import java.util.Scanner;\n\npublic class DoWhile {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int num;\n\n        // Runs at least once — perfect for input validation\n        do {\n            System.out.print("Enter a number (1-10): ");\n            num = sc.nextInt();\n        } while (num < 1 || num > 10); // repeat if invalid\n\n        System.out.println("You entered: " + num);\n    }\n}'
              },
              {
                title: '4. for-each loop (enhanced for)',
                code: 'public class ForEach {\n    public static void main(String[] args) {\n        String[] fruits = {"Apple","Banana","Cherry","Date"};\n\n        // for-each — reads every element, no index needed\n        for (String fruit : fruits) {\n            System.out.println("Fruit: " + fruit);\n        }\n\n        // break and continue work inside for-each too\n        for (String fruit : fruits) {\n            if (fruit.equals("Banana")) continue; // skip Banana\n            if (fruit.equals("Date"))   break;    // stop at Date\n            System.out.println(fruit);\n            // prints: Apple, Cherry\n        }\n    }\n}'
              }
            ]
          },
          {
            id: 5,
            title: 'Methods (Functions)',
            duration: '35 min',
            notes: 'A method is like a vending machine — you press a button (call the method), it does work, and returns a result (snack). Define it once, use it everywhere. Methods make code reusable, testable, and readable.\n\n📌 Key Points:\n• Method signature: accessModifier returnType methodName(paramType param)\n• void means the method returns nothing\n• return sends a value back to the caller and exits the method\n• Method overloading: same name, different parameters — Java picks the correct version\n• static methods belong to the class itself, not to any object instance\n• Parameters are passed by value — primitives are copied; objects pass a copy of the reference\n• Each method should do ONE thing well (Single Responsibility Principle)\n\n🔑 Syntax:\n  static int add(int a, int b) {\n      return a + b;\n  }\n  // Call: int result = add(5, 3);\n\n💡 Tip: If you copy-paste the same code block twice, that\'s a sign it should be a method.\n\n⚠️ Common Mistake: A non-void method must return a value on every possible code path, or the compiler gives an error.',
            codeExamples: [
              {
                title: '1. void method (no return value)',
                code: 'public class Methods {\n\n    static void printWelcome() {\n        System.out.println("=== Welcome to Java! ===");\n        System.out.println("Let\'s start coding.");\n    }\n\n    static void printLine(int count) {\n        for (int i = 0; i < count; i++) System.out.print("-");\n        System.out.println();\n    }\n\n    public static void main(String[] args) {\n        printWelcome();\n        printLine(25);\n        printWelcome();\n    }\n}'
              },
              {
                title: '2. Methods with return values',
                code: 'public class Calculator {\n\n    static int add(int a, int b)           { return a + b; }\n    static int max(int a, int b)           { return (a > b) ? a : b; }\n    static double circleArea(double r)     { return Math.PI * r * r; }\n    static boolean isEven(int n)           { return n % 2 == 0; }\n\n    public static void main(String[] args) {\n        System.out.println(add(5, 3));          // 8\n        System.out.println(max(10, 7));         // 10\n        System.out.printf("Area: %.2f%n", circleArea(4.0)); // 50.27\n        System.out.println(isEven(6));          // true\n    }\n}'
              },
              {
                title: '3. Method overloading',
                code: 'public class Overload {\n\n    // Same method name, different parameter types/count\n    static int multiply(int a, int b)           { return a * b; }\n    static double multiply(double a, double b)  { return a * b; }\n    static int multiply(int a, int b, int c)    { return a * b * c; }\n\n    public static void main(String[] args) {\n        System.out.println(multiply(3, 4));       // 12   (int version)\n        System.out.println(multiply(2.5, 3.0));   // 7.5  (double version)\n        System.out.println(multiply(2, 3, 4));    // 24   (3-param version)\n    }\n}'
              }
            ]
          }
        ]
      },
      {
        level: 'intermediate',
        title: 'Object-Oriented Programming',
        lessons: [
          {
            id: 6,
            title: 'Classes & Objects',
            duration: '45 min',
            notes: 'Think of a class like a cookie cutter — it defines the shape. Each cookie you press out is an object (an instance). The cutter (class) defines the pattern; each cookie (object) is real and can have different toppings (field values).\n\n📌 Key Points:\n• A class bundles related data (fields) and actions (methods) together\n• An object is created with the new keyword: new ClassName()\n• Constructor — special method called when an object is created; same name as the class\n• this — refers to the current object (used to distinguish field names from parameter names)\n• Encapsulation: make fields private, expose access via public getters and setters\n• Access modifiers: public (anyone), private (this class only), protected (subclasses)\n\n🔑 Syntax:\n  class Dog { private String name; Dog(String n){ this.name=n; } String getName(){ return name; } }\n  Dog d = new Dog("Rex");\n\n💡 Tip: Keep fields private by default and add getters/setters only for what needs to be visible.\n\n⚠️ Common Mistake: Using constructor parameter names same as fields without this. Without this.name = name, the field is never set.',
            codeExamples: [
              {
                title: '1. Defining a class and creating objects',
                code: 'class Car {\n    String brand;\n    int    year;\n    double price;\n\n    Car(String brand, int year, double price) {\n        this.brand = brand;\n        this.year  = year;\n        this.price = price;\n    }\n\n    void printInfo() {\n        System.out.println(brand + " (" + year + ") — $" + price);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Car c1 = new Car("Toyota", 2023, 28000);\n        Car c2 = new Car("BMW",    2022, 55000);\n        c1.printInfo(); // Toyota (2023) — $28000.0\n        c2.printInfo(); // BMW (2022) — $55000.0\n    }\n}'
              },
              {
                title: '2. Encapsulation — private fields with getters/setters',
                code: 'class BankAccount {\n    private String owner;\n    private double balance;\n\n    BankAccount(String owner, double balance) {\n        this.owner   = owner;\n        this.balance = balance;\n    }\n\n    double getBalance() { return balance; }\n    String getOwner()   { return owner; }\n\n    void deposit(double amount) {\n        if (amount > 0) balance += amount;\n    }\n\n    void withdraw(double amount) {\n        if (amount > 0 && amount <= balance) balance -= amount;\n        else System.out.println("Insufficient funds!");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        BankAccount acc = new BankAccount("Alice", 1000);\n        acc.deposit(500);\n        acc.withdraw(200);\n        System.out.println("Balance: $" + acc.getBalance()); // $1300.0\n    }\n}'
              },
              {
                title: '3. Constructor overloading',
                code: 'class Rectangle {\n    double width, height;\n\n    Rectangle(double w, double h) { // rectangle\n        this.width  = w;\n        this.height = h;\n    }\n\n    Rectangle(double side) {         // square shortcut\n        this.width  = side;\n        this.height = side;\n    }\n\n    double area()      { return width * height; }\n    double perimeter() { return 2 * (width + height); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Rectangle rect   = new Rectangle(5.0, 3.0);\n        Rectangle square = new Rectangle(4.0);\n        System.out.println("Rect area: "   + rect.area());   // 15.0\n        System.out.println("Square area: " + square.area()); // 16.0\n    }\n}'
              }
            ]
          },
          {
            id: 7,
            title: 'Inheritance & Polymorphism',
            duration: '50 min',
            notes: 'Inheritance is like a family tree — children inherit traits from parents. A Dog class can extend Animal and automatically get all Animal behaviour, then add its own. Polymorphism means you can treat any Animal the same way regardless of which specific animal it is.\n\n📌 Key Points:\n• extends makes a subclass that inherits all public/protected members of the superclass\n• super() calls the parent constructor — must be the FIRST line in the subclass constructor\n• @Override marks a method that replaces the parent\'s version\n• A parent reference can hold any child object: Animal a = new Dog();\n• The correct method is picked at runtime based on the actual object type\n• Java allows only single inheritance (one parent class) but multiple interfaces\n• final class cannot be subclassed; final method cannot be overridden\n\n🔑 Syntax:\n  class Dog extends Animal {\n      @Override void speak() { System.out.println("Woof!"); }\n  }\n\n💡 Tip: Always write @Override — it lets the compiler catch typos in method names.\n\n⚠️ Common Mistake: Calling super() not as first statement in constructor causes a compile error.',
            codeExamples: [
              {
                title: '1. Basic inheritance',
                code: 'class Animal {\n    String name;\n    Animal(String name) { this.name = name; }\n    void eat()   { System.out.println(name + " is eating."); }\n    void speak() { System.out.println(name + " makes a sound."); }\n}\n\nclass Dog extends Animal {\n    String breed;\n    Dog(String name, String breed) {\n        super(name);       // parent constructor must come first\n        this.breed = breed;\n    }\n    @Override\n    void speak() { System.out.println(name + " says: Woof!"); }\n    void fetch() { System.out.println(name + " fetches the ball!"); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog d = new Dog("Rex", "Labrador");\n        d.eat();    // inherited from Animal\n        d.speak();  // Rex says: Woof!  (overridden)\n        d.fetch();  // Dog-only method\n    }\n}'
              },
              {
                title: '2. Polymorphism — one reference, many forms',
                code: 'class Shape  { double area() { return 0; } }\n\nclass Circle extends Shape {\n    double r;\n    Circle(double r) { this.r = r; }\n    @Override double area() { return Math.PI * r * r; }\n}\n\nclass Rect extends Shape {\n    double w, h;\n    Rect(double w, double h) { this.w=w; this.h=h; }\n    @Override double area() { return w * h; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        // Parent references hold child objects\n        Shape[] shapes = { new Circle(5), new Rect(4,6), new Circle(3) };\n\n        for (Shape s : shapes) {\n            // Correct area() is called for each real type\n            System.out.printf("Area: %.2f%n", s.area());\n        }\n        // Area: 78.54\n        // Area: 24.00\n        // Area: 28.27\n    }\n}'
              },
              {
                title: '3. instanceof and downcasting',
                code: 'class Animal { String name; Animal(String n){ name=n; } }\nclass Dog extends Animal { Dog(String n){ super(n); } void fetch(){ System.out.println(name+" fetches!"); } }\nclass Cat extends Animal { Cat(String n){ super(n); } void purr() { System.out.println(name+" purrs!");  } }\n\npublic class Main {\n    public static void main(String[] args) {\n        Animal[] animals = { new Dog("Rex"), new Cat("Mia"), new Dog("Max") };\n\n        for (Animal a : animals) {\n            // Pattern matching (Java 16+) — check and cast in one step\n            if      (a instanceof Dog d) d.fetch();\n            else if (a instanceof Cat c) c.purr();\n        }\n        // Rex fetches!\n        // Mia purrs!\n        // Max fetches!\n    }\n}'
              }
            ]
          },
          {
            id: 8,
            title: 'Interfaces & Abstract Classes',
            duration: '45 min',
            notes: 'An interface is a contract — it says "any class that implements me MUST have these methods." An abstract class is a partial blueprint — it provides some finished methods and leaves others for subclasses to complete.\n\n📌 Key Points:\n• interface lists method signatures; implementing class must provide the body\n• implements connects a class to an interface\n• A class can implement MULTIPLE interfaces but extend only ONE class\n• abstract class can have both abstract methods (no body) and normal methods\n• You cannot create objects from interfaces or abstract classes directly\n• default methods in interfaces (Java 8+) provide a default implementation\n• Use interface for unrelated classes sharing a capability; abstract class for closely related classes\n\n🔑 Syntax:\n  interface Drawable { void draw(); }\n  abstract class Shape { abstract double area(); void describe(){ ... } }\n\n💡 Tip: Program to the interface, not the implementation. Declare variables as the interface type for maximum flexibility.\n\n⚠️ Common Mistake: Confusing abstract class with interface. Key rule: one parent class maximum, but unlimited interfaces.',
            codeExamples: [
              {
                title: '1. Interface implementation',
                code: 'interface Drawable {\n    void draw();  // every class MUST implement this\n    default void printInfo() {  // optional default method\n        System.out.println("I am a drawable shape!");\n    }\n}\n\nclass Circle implements Drawable {\n    double radius;\n    Circle(double r) { this.radius = r; }\n    @Override public void draw() {\n        System.out.println("Drawing circle, radius=" + radius);\n    }\n}\n\nclass Square implements Drawable {\n    double side;\n    Square(double s) { this.side = s; }\n    @Override public void draw() {\n        System.out.println("Drawing square, side=" + side);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Drawable[] shapes = { new Circle(5), new Square(3) };\n        for (Drawable d : shapes) { d.draw(); d.printInfo(); }\n    }\n}'
              },
              {
                title: '2. Abstract class',
                code: 'abstract class Vehicle {\n    String brand;\n    Vehicle(String brand) { this.brand = brand; }\n\n    abstract void move();  // subclasses MUST implement\n\n    void stop() { System.out.println(brand + " stopped."); } // shared\n}\n\nclass Car  extends Vehicle {\n    Car(String b)  { super(b); }\n    @Override void move() { System.out.println(brand + " drives on road."); }\n}\n\nclass Boat extends Vehicle {\n    Boat(String b) { super(b); }\n    @Override void move() { System.out.println(brand + " sails on water."); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Vehicle[] v = { new Car("Toyota"), new Boat("Yamaha") };\n        for (Vehicle x : v) { x.move(); x.stop(); }\n    }\n}'
              },
              {
                title: '3. Implementing multiple interfaces',
                code: 'interface Swimmable { void swim(); }\ninterface Flyable   { void fly();  }\ninterface Runnable  { void run();  }\n\n// Duck can do all three!\nclass Duck implements Swimmable, Flyable, Runnable {\n    String name;\n    Duck(String n) { this.name = n; }\n    @Override public void swim() { System.out.println(name + " swims!"); }\n    @Override public void fly()  { System.out.println(name + " flies!"); }\n    @Override public void run()  { System.out.println(name + " runs!"); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Duck d = new Duck("Donald");\n        d.swim(); d.fly(); d.run();\n\n        // Can be used as any of its interface types\n        Swimmable s = d;  s.swim();\n        Flyable   f = d;  f.fly();\n    }\n}'
              }
            ]
          },
          {
            id: 9,
            title: 'Collections: ArrayList & HashMap',
            duration: '40 min',
            notes: 'Think of ArrayList like a shopping list that grows automatically, and HashMap like a dictionary where each word (key) has a definition (value). These are the two most commonly used Java collection types.\n\n📌 Key Points:\n• ArrayList<T> — ordered, resizable list; allows duplicates; fast at reading by index\n• HashMap<K,V> — stores key-value pairs; keys must be unique; very fast lookup\n• Both require import java.util.*;\n• ArrayList: add(), get(i), remove(i), size(), contains(), set(i, val)\n• HashMap: put(k,v), get(k), remove(k), containsKey(k), keySet(), values(), entrySet()\n• Generic types (e.g., ArrayList<String>) enforce type safety at compile time\n• HashMap.get() returns null for missing keys — use getOrDefault() to avoid NullPointerException\n\n🔑 Syntax:\n  ArrayList<String> list = new ArrayList<>();\n  HashMap<String,Integer> map = new HashMap<>();\n\n💡 Tip: Use getOrDefault("key", 0) to safely get a value with a fallback instead of checking for null every time.\n\n⚠️ Common Mistake: Calling list.remove(2) on an Integer list removes by index (element at position 2), not the value 2. Use list.remove(Integer.valueOf(2)) to remove by value.',
            codeExamples: [
              {
                title: '1. ArrayList basics',
                code: 'import java.util.ArrayList;\n\npublic class ListDemo {\n    public static void main(String[] args) {\n        ArrayList<String> names = new ArrayList<>();\n        names.add("Alice");\n        names.add("Bob");\n        names.add("Charlie");\n\n        System.out.println(names);              // [Alice, Bob, Charlie]\n        System.out.println(names.get(1));       // Bob\n        System.out.println(names.size());       // 3\n        System.out.println(names.contains("Alice")); // true\n\n        names.remove("Bob");\n        System.out.println(names);              // [Alice, Charlie]\n\n        for (String name : names) {\n            System.out.println("Hello, " + name);\n        }\n    }\n}'
              },
              {
                title: '2. HashMap basics',
                code: 'import java.util.HashMap;\n\npublic class MapDemo {\n    public static void main(String[] args) {\n        HashMap<String, Integer> scores = new HashMap<>();\n        scores.put("Alice",   92);\n        scores.put("Bob",     78);\n        scores.put("Charlie", 85);\n\n        System.out.println(scores.get("Alice"));       // 92\n        System.out.println(scores.containsKey("Bob")); // true\n        System.out.println(scores.size());             // 3\n\n        // Loop over all entries\n        for (var entry : scores.entrySet()) {\n            System.out.println(entry.getKey() + " -> " + entry.getValue());\n        }\n\n        // Safe access with default value\n        int zara = scores.getOrDefault("Zara", 0);\n        System.out.println("Zara: " + zara); // 0\n    }\n}'
              },
              {
                title: '3. Sorting and useful collection utilities',
                code: 'import java.util.*;\n\npublic class CollUtil {\n    public static void main(String[] args) {\n        ArrayList<Integer> nums = new ArrayList<>(Arrays.asList(5,2,8,1,9,3));\n\n        Collections.sort(nums);\n        System.out.println(nums); // [1, 2, 3, 5, 8, 9]\n\n        nums.sort(Collections.reverseOrder());\n        System.out.println(nums); // [9, 8, 5, 3, 2, 1]\n\n        System.out.println("Min: " + Collections.min(nums)); // 1\n        System.out.println("Max: " + Collections.max(nums)); // 9\n        System.out.println("Freq of 5: " + Collections.frequency(nums, 5)); // 1\n    }\n}'
              }
            ]
          }
        ]
      },
      {
        level: 'advanced',
        title: 'Advanced Java',
        lessons: [
          {
            id: 10,
            title: 'Exception Handling',
            duration: '40 min',
            notes: 'Think of exception handling like a safety net under a tightrope walker — when something goes wrong, the net catches the fall so the show can continue. Without exception handling, one error crashes the entire program.\n\n📌 Key Points:\n• try — wraps code that might throw an exception\n• catch — handles the exception if one is thrown\n• finally — always runs regardless of success or failure (great for cleanup)\n• throw — manually fires an exception\n• throws — declares that a method might throw an exception\n• Checked exceptions must be caught or declared (IOException, SQLException)\n• Unchecked exceptions don\'t require handling (NullPointerException, ArrayIndexOutOfBoundsException)\n• Custom exception: extend Exception (checked) or RuntimeException (unchecked)\n\n🔑 Syntax:\n  try { riskyCode(); }\n  catch (ExceptionType e) { handle(e); }\n  finally { cleanup(); }\n\n💡 Tip: Catch the most specific exception first. Put catch(Exception e) last as a safety net.\n\n⚠️ Common Mistake: Empty catch blocks silently hide bugs. Always at minimum print the exception message.',
            codeExamples: [
              {
                title: '1. try / catch / finally',
                code: 'public class ExDemo {\n    public static void main(String[] args) {\n        try {\n            int[] arr = {1, 2, 3};\n            System.out.println(arr[10]); // out of bounds!\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.println("Caught: " + e.getMessage());\n        } finally {\n            System.out.println("Always runs — cleanup here.");\n        }\n\n        try {\n            int result = 10 / 0;\n        } catch (ArithmeticException e) {\n            System.out.println("Cannot divide by zero!");\n        }\n    }\n}'
              },
              {
                title: '2. Custom exception',
                code: 'class InsufficientFundsException extends Exception {\n    InsufficientFundsException(double need) {\n        super("You need $" + need + " more.");\n    }\n}\n\nclass Account {\n    double balance = 500;\n    void withdraw(double amount) throws InsufficientFundsException {\n        if (amount > balance)\n            throw new InsufficientFundsException(amount - balance);\n        balance -= amount;\n        System.out.println("Withdrew $" + amount);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Account acc = new Account();\n        try {\n            acc.withdraw(700);\n        } catch (InsufficientFundsException e) {\n            System.out.println("Error: " + e.getMessage());\n        }\n    }\n}'
              },
              {
                title: '3. try-with-resources',
                code: 'import java.io.*;\n\npublic class TryResources {\n    public static void main(String[] args) {\n        // The file is automatically closed after the try block\n        // No finally { reader.close(); } needed!\n        try (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {\n            String line;\n            while ((line = br.readLine()) != null) {\n                System.out.println(line);\n            }\n        } catch (IOException e) {\n            System.out.println("File error: " + e.getMessage());\n        }\n        // br is already closed here — automatically\n    }\n}'
              }
            ]
          },
          {
            id: 11,
            title: 'Java Streams & Lambdas',
            duration: '55 min',
            notes: 'Streams are like an assembly line for your data — raw materials (a list) flow in, each station (filter, map) transforms them, and a finished product (new list) comes out. Lambdas are the short, inline functions that power each station.\n\n📌 Key Points:\n• Lambda: (params) -> expression — a short anonymous function\n• Stream pipeline: source → intermediate operations → terminal operation\n• filter() — keeps elements matching a condition\n• map() — transforms each element into something else\n• collect() — gathers results into a List, Set, or Map\n• reduce() — combines all elements into a single value\n• sorted(), distinct(), limit(), count() are other useful operations\n• Streams are lazy — nothing runs until a terminal operation is called\n\n🔑 Syntax:\n  list.stream()\n      .filter(x -> x > 0)\n      .map(x -> x * 2)\n      .collect(Collectors.toList());\n\n💡 Tip: Read a stream pipeline left to right — each step says what to do, not how. Very readable.\n\n⚠️ Common Mistake: Trying to reuse a stream after collect(). Each stream can only be consumed once — create a new one from the source.',
            codeExamples: [
              {
                title: '1. Lambda expressions',
                code: 'import java.util.*;\n\npublic class LambdaDemo {\n    public static void main(String[] args) {\n        List<String> names = Arrays.asList("Charlie","Alice","Bob","Dave");\n\n        // Sort alphabetically with lambda\n        names.sort((a, b) -> a.compareTo(b));\n\n        // Print each with lambda\n        names.forEach(name -> System.out.println("Hello, " + name));\n\n        // Method reference shorthand (same as x -> System.out.println(x))\n        names.forEach(System.out::println);\n    }\n}'
              },
              {
                title: '2. Stream filter, map, collect',
                code: 'import java.util.*;\nimport java.util.stream.*;\n\npublic class StreamDemo {\n    public static void main(String[] args) {\n        List<Integer> numbers = Arrays.asList(1,2,3,4,5,6,7,8,9,10);\n\n        // Keep evens, double them, collect to list\n        List<Integer> result = numbers.stream()\n            .filter(n -> n % 2 == 0)     // 2,4,6,8,10\n            .map(n -> n * 2)              // 4,8,12,16,20\n            .collect(Collectors.toList());\n        System.out.println(result); // [4, 8, 12, 16, 20]\n\n        // Sum all numbers\n        int sum = numbers.stream().reduce(0, Integer::sum);\n        System.out.println("Sum: " + sum); // 55\n\n        // Count numbers greater than 5\n        long count = numbers.stream().filter(n -> n > 5).count();\n        System.out.println("Count > 5: " + count); // 5\n    }\n}'
              },
              {
                title: '3. Streams with strings and joining',
                code: 'import java.util.*;\nimport java.util.stream.*;\n\npublic class StreamStr {\n    public static void main(String[] args) {\n        List<String> langs = Arrays.asList("Java","Python","C","JavaScript","Go");\n\n        // Filter length > 3, uppercase, sort\n        List<String> result = langs.stream()\n            .filter(w -> w.length() > 3)\n            .map(String::toUpperCase)\n            .sorted()\n            .collect(Collectors.toList());\n        System.out.println(result); // [JAVA, JAVASCRIPT, PYTHON]\n\n        // Join into one string\n        String joined = langs.stream().collect(Collectors.joining(", "));\n        System.out.println(joined); // Java, Python, C, JavaScript, Go\n    }\n}'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'python',
    title: 'Python',
    description: 'The most beginner-friendly language on the planet. Used in AI, data science, automation, and web development.',
    icon: '🐍',
    color: '#3776ab',
    gradient: 'linear-gradient(135deg, #3776ab, #ffd43b)',
    lessonCount: 40,
    duration: '8 weeks',
    students: 18500,
    rating: 4.9,
    tags: ['AI/ML', 'Scripting', 'Data Science'],
    curriculum: [
      {
        level: 'beginner',
        title: 'Python Fundamentals',
        lessons: [
          {
            id: 1,
            title: 'Introduction to Python & Setup',
            duration: '10 min',
            notes: 'Python reads almost like plain English — that\'s why it\'s the world\'s most popular first language. It powers Instagram, NASA tools, ChatGPT, and countless AI / data science projects.\n\n📌 Key Points:\n• Python is interpreted — no compile step; run directly: python hello.py\n• Indentation (4 spaces) defines code blocks — no curly braces!\n• print() outputs text to the console\n• Comments start with # — Python ignores everything after it on that line\n• Python is dynamically typed — no type declarations needed\n• Always use Python 3 — Python 2 is obsolete and unsupported\n\n🔑 Syntax:\n  print("Hello, World!")\n  name = "Alice"\n  # This is a comment\n\n💡 Tip: Install Python from python.org. Use VS Code + Python extension. Run: python hello.py\n\n⚠️ Common Mistake: Mixing tabs and spaces causes IndentationError. Configure your editor to always use 4 spaces.',
            codeExamples: [
              {
                title: '1. Hello World',
                code: '# Your first Python program\nprint("Hello, World!")\nprint("Welcome to Python!")\n\n# No class, no main(), no semicolons\n# Python keeps it simple!'
              },
              {
                title: '2. print() options',
                code: 'print("Line 1")\nprint("Line 2")\n\n# Multiple values\nprint("Name:", "Alice", "Age:", 25)         # Name: Alice Age: 25\n\n# Custom separator\nprint("one", "two", "three", sep=" | ")     # one | two | three\n\n# No newline at end\nprint("No newline", end="")\nprint(" — same line")\n\n# f-string (best way to format)\nname = "Bob"\nage  = 30\nprint(f"Hello {name}, you are {age} years old!")'
              },
              {
                title: '3. Comments and variables',
                code: '# Single-line comment\n\n"""\nMulti-line string / docstring.\nUsed to document code.\nPython does not execute this.\n"""\n\n# Variables — no type declaration needed\nname   = "Alice"   # str\nage    = 25        # int\nheight = 5.9       # float\nactive = True      # bool\n\nprint(name, age, height, active)\nprint(type(name))   # <class \'str\'>\nprint(type(age))    # <class \'int\'>'
              }
            ]
          },
          {
            id: 2,
            title: 'Variables & Data Types',
            duration: '20 min',
            notes: 'Python variables are like sticky notes — attach a name to any value and Python figures out the type automatically. You can reattach the same name to a completely different value later.\n\n📌 Key Points:\n• int — whole numbers: 5, -10, 1_000_000\n• float — decimals: 3.14, -0.5\n• str — text in quotes: "hello" or \'hello\'\n• bool — True or False (capital letters — required!)\n• None — absence of a value (like null in other languages)\n• type(x) — tells you what type x is\n• f-strings: f"Hello {name}" — cleanest way to embed values in text\n• int(), float(), str() convert between types\n\n🔑 Syntax:\n  age    = 25\n  name   = "Alice"\n  active = True\n  print(f"{name} is {age} years old")\n\n💡 Tip: Use f-strings for all string formatting — much cleaner than "Hello " + name.\n\n⚠️ Common Mistake: true / false (lowercase) cause NameError. Python booleans are True and False with capital first letter.',
            codeExamples: [
              {
                title: '1. Python data types',
                code: 'age     = 25            # int\nheight  = 5.9           # float\nname    = "Alice"       # str\nactive  = True          # bool\nnothing = None          # NoneType\n\nprint(age,     type(age))      # 25 <class \'int\'>\nprint(height,  type(height))   # 5.9 <class \'float\'>\nprint(name,    type(name))     # Alice <class \'str\'>\nprint(active,  type(active))   # True <class \'bool\'>\nprint(nothing, type(nothing))  # None <class \'NoneType\'>'
              },
              {
                title: '2. String operations and f-strings',
                code: 'name = "CodeLearn"\n\nprint(len(name))                   # 9\nprint(name.upper())                # CODELEARN\nprint(name.lower())                # codelearn\nprint(name[0])                     # C\nprint(name[-1])                    # n (last char)\nprint(name[0:4])                   # Code\nprint(name.replace("Code","Pro"))  # ProLearn\nprint("Code" in name)              # True\n\n# f-string formatting\nage = 25\nprint(f"{name}, age {age}")       # CodeLearn, age 25\nprint(f"Pi ≈ {3.14159:.2f}")     # Pi ≈ 3.14'
              },
              {
                title: '3. Type conversion',
                code: '# str -> number\nnum_str = "42"\nnum_int = int(num_str)     # "42" -> 42\nnum_flt = float("3.14")   # "3.14" -> 3.14\n\nprint(num_int + 8)         # 50\nprint(num_flt * 2)         # 6.28\n\n# number -> str\nprice = 19.99\nprint("Price: $" + str(price))  # Price: $19.99\n\n# Check type\nprint(isinstance(42, int))      # True\nprint(isinstance("hi", str))    # True\n\n# input() always returns str — convert immediately\n# age = int(input("Enter your age: "))  # safe conversion'
              }
            ]
          },
          {
            id: 3,
            title: 'Control Flow: if / elif / else',
            duration: '20 min',
            notes: 'Python uses if/elif/else for decisions. Like a real-life flowchart: "If it\'s raining, take an umbrella. If it\'s cloudy, take a jacket. Otherwise, go as you are." The colon and indentation replace curly braces — Python\'s way of saying "this block belongs here."\n\n📌 Key Points:\n• if runs when condition is True; elif adds another check; else is the fallback\n• Indentation (4 spaces) defines the block — absolutely critical!\n• Comparison: == != < > <= >=\n• Logical: and, or, not (Python uses words, not && || !)\n• Truthy/Falsy: 0, "", [], {}, None, False are falsy; everything else truthy\n• Chained: 0 < age < 18 (works in Python — unique!)\n• Ternary: result = x if condition else y\n\n🔑 Syntax:\n  if condition:\n      do_this()\n  elif other:\n      do_that()\n  else:\n      fallback()\n\n💡 Tip: Python\'s chained comparisons (1 < x < 10) are very readable — use them!\n\n⚠️ Common Mistake: Forgetting the colon : after if/elif/else causes immediate SyntaxError.',
            codeExamples: [
              {
                title: '1. if / elif / else',
                code: 'score = 82\n\nif score >= 90:\n    print("Grade: A")\nelif score >= 80:\n    print("Grade: B")    # this runs\nelif score >= 70:\n    print("Grade: C")\nelse:\n    print("Grade: F")'
              },
              {
                title: '2. Logical operators and truthy/falsy',
                code: 'age    = 22\nhas_id = True\n\n# and / or / not\ncan_enter = age >= 18 and has_id\nprint("Can enter:", can_enter)   # True\n\nis_free = age < 5 or age > 65\nprint("Free entry:", is_free)    # False\n\n# Chained comparison (Pythonic!)\nif 0 < age < 100:\n    print("Valid age")           # runs\n\n# Truthy / Falsy\nname = ""\nif name:\n    print("Has name")\nelse:\n    print("No name given")       # runs (empty str is falsy)'
              },
              {
                title: '3. Ternary expression',
                code: '# Ternary: value = x if condition else y\nscore = 75\nresult = "Pass" if score >= 50 else "Fail"\nprint(result)  # Pass\n\n# Nested ternary (use sparingly)\ngrade = "A" if score>=90 else "B" if score>=80 else "C" if score>=70 else "F"\nprint(grade)   # C\n\n# Practical example\ntemp = 30\noutfit = "shorts" if temp > 25 else "jacket" if temp > 15 else "coat"\nprint(f"Wear: {outfit}")  # Wear: shorts'
              }
            ]
          },
          {
            id: 4,
            title: 'Loops: for and while',
            duration: '25 min',
            notes: 'A for loop is like a tour guide visiting every stop on a list — it visits each item automatically. A while loop is like a security guard checking until conditions are met. Python\'s loops are versatile and work on any sequence.\n\n📌 Key Points:\n• for item in collection — visits every element\n• range(n) → 0 to n-1; range(start, stop, step) gives full control\n• while condition — repeats until condition becomes False\n• break — exit loop immediately; continue — skip to next iteration\n• enumerate(lst) — get index AND value: for i, val in enumerate(lst)\n• zip(a, b) — loop two collections in parallel\n• List comprehension: [expr for x in iterable if cond]\n\n🔑 Syntax:\n  for item in list: ...\n  for i in range(10): ...\n  while condition: ...\n\n💡 Tip: Use enumerate() instead of range(len(list)) — it\'s cleaner and more Pythonic.\n\n⚠️ Common Mistake: Modifying a list while iterating over it causes skipped elements. Iterate over list[:] (a copy) instead.',
            codeExamples: [
              {
                title: '1. for loop with range()',
                code: '# Print 1 to 5\nfor i in range(1, 6):\n    print(i, end=" ")   # 1 2 3 4 5\nprint()\n\n# Count down with step -1\nfor i in range(5, 0, -1):\n    print(i, end=" ")   # 5 4 3 2 1\nprint()\n\n# Loop over a list\nfruits = ["Apple", "Banana", "Cherry"]\nfor fruit in fruits:\n    print(f"I like {fruit}")\n\n# enumerate — index AND value\nfor i, fruit in enumerate(fruits, start=1):\n    print(f"{i}. {fruit}")'
              },
              {
                title: '2. while loop',
                code: '# Double n until it exceeds 1000\nn = 1\nwhile n <= 1000:\n    print(n, end=" ")\n    n *= 2\nprint()\n# 1 2 4 8 16 32 64 128 256 512\n\n# Input validation with while True\nwhile True:\n    answer = input("Type yes or no: ").strip().lower()\n    if answer in ("yes", "no"):\n        break\n    print("Invalid — type exactly \'yes\' or \'no\'.")\nprint(f"You chose: {answer}")'
              },
              {
                title: '3. break, continue, and list comprehension',
                code: '# break — stop early\nfor i in range(10):\n    if i == 5: break\n    print(i, end=" ")    # 0 1 2 3 4\nprint()\n\n# continue — skip iteration\nfor i in range(10):\n    if i % 2 == 0: continue\n    print(i, end=" ")    # 1 3 5 7 9\nprint()\n\n# Nested loops — multiplication table\nfor i in range(1, 4):\n    for j in range(1, 4):\n        print(f"{i*j:2}", end=" ")\n    print()\n\n# List comprehension — one-line loop\nsquares = [x**2 for x in range(1, 6)]\nprint(squares)   # [1, 4, 9, 16, 25]\nevens   = [x for x in range(20) if x % 2 == 0]\nprint(evens)'
              }
            ]
          },
          {
            id: 5,
            title: 'Functions',
            duration: '30 min',
            notes: 'A function is a reusable recipe — write the steps once, give it a name, call it whenever needed. Python functions are very flexible: default parameters, keyword arguments, variable-length arguments, and multiple return values.\n\n📌 Key Points:\n• def defines a function; return sends a value back\n• No return → function returns None automatically\n• Default parameter: def greet(name="World") — argument optional\n• Keyword argument: greet(name="Alice") — pass by name, any order\n• *args — extra positional args collected as a tuple\n• **kwargs — extra keyword args collected as a dict\n• Functions are objects — pass them as arguments to other functions\n• Docstring: triple-quoted string right after def — documents purpose\n\n🔑 Syntax:\n  def func(param, optional="default"):\n      """Docstring."""\n      return result\n\n💡 Tip: A function should do ONE thing. If you can\'t name it in 2-3 words, it probably does too much.\n\n⚠️ Common Mistake: Mutable default (def fn(lst=[])): Python creates the list ONCE. All calls share it! Use def fn(lst=None): lst = lst or [].',
            codeExamples: [
              {
                title: '1. Basic functions',
                code: 'def greet(name):\n    """Print a greeting."""\n    print(f"Hello, {name}!")\n\ndef add(a, b):\n    """Return sum of a and b."""\n    return a + b\n\ndef is_even(n):\n    return n % 2 == 0\n\ngreet("Alice")          # Hello, Alice!\nprint(add(5, 3))        # 8\nprint(is_even(6))       # True\nprint(is_even(7))       # False'
              },
              {
                title: '2. Default and keyword arguments',
                code: 'def power(base, exponent=2):\n    """Raise base to exponent (default: square)."""\n    return base ** exponent\n\nprint(power(4))          # 16   (4²)\nprint(power(2, 10))      # 1024 (2¹⁰)\nprint(power(3, 3))       # 27\n\ndef describe(name, age, city="Unknown"):\n    print(f"{name}, age {age}, from {city}")\n\ndescribe("Alice", 25, city="London")  # Alice, age 25, from London\ndescribe(age=30, name="Bob")          # Bob, age 30, from Unknown'
              },
              {
                title: '3. *args, **kwargs, and multiple returns',
                code: '# *args — any number of positional args\ndef total(*numbers):\n    return sum(numbers)\n\nprint(total(1, 2, 3))          # 6\nprint(total(10, 20, 30, 40))   # 100\n\n# **kwargs — any number of keyword args\ndef show_info(**info):\n    for k, v in info.items():\n        print(f"  {k}: {v}")\n\nshow_info(name="Alice", age=25, city="London")\n\n# Multiple return values\ndef min_max(nums):\n    return min(nums), max(nums)\n\nlo, hi = min_max([3, 1, 9, 4, 7])\nprint(f"Min: {lo}, Max: {hi}")  # Min: 1, Max: 9'
              }
            ]
          }
        ]
      },
      {
        level: 'intermediate',
        title: 'Python Data Structures',
        lessons: [
          {
            id: 6,
            title: 'Lists, Tuples & Sets',
            duration: '35 min',
            notes: 'Python has three important collection types. A list is an ordered, changeable sequence. A tuple is a locked list — great for data that shouldn\'t change. A set removes duplicates automatically and excels at membership testing.\n\n📌 Key Points:\n• list [] — ordered, mutable, allows duplicates; most versatile\n• tuple () — ordered, immutable (cannot change); faster and memory-efficient\n• set {} — unordered, unique values only; O(1) membership testing\n• Negative index: lst[-1] = last, lst[-2] = second-to-last\n• Slicing: lst[start:stop:step]\n• List comprehension: [expr for x in iterable if cond]\n• Set operations: & intersection, | union, - difference\n\n🔑 Syntax:\n  fruits = ["apple", "banana"]\n  point  = (3, 4)\n  unique = {1, 2, 3, 3, 2}   # → {1, 2, 3}\n\n💡 Tip: Use tuples for fixed data (coordinates, RGB, DB rows) — they signal "this should not change".\n\n⚠️ Common Mistake: Trying to modify a tuple element raises TypeError — that\'s by design.',
            codeExamples: [
              {
                title: '1. List operations',
                code: 'fruits = ["Apple", "Banana", "Cherry"]\n\nprint(fruits[0])     # Apple (first)\nprint(fruits[-1])    # Cherry (last)\nprint(fruits[1:])    # [\'Banana\', \'Cherry\']\n\nfruits.append("Date")         # add to end\nfruits.insert(1, "Avocado")   # insert at position\nfruits.remove("Banana")       # remove by value\npopped = fruits.pop()         # remove and return last\n\nprint(fruits)\n\nnums = [3, 1, 4, 1, 5, 9, 2]\nnums.sort()\nprint(nums)               # [1, 1, 2, 3, 4, 5, 9]\nnums.sort(reverse=True)\nprint(nums)               # [9, 5, 4, 3, 2, 1, 1]'
              },
              {
                title: '2. Tuples and sets',
                code: '# Tuple — immutable\npoint = (3, 4)\nprint(point[0])    # 3\n# point[0] = 10  # TypeError!\n\nx, y = point       # unpack\nprint(f"x={x}, y={y}")\n\n# Set — unique values, unordered\nnums = {1, 2, 3, 3, 2, 1}\nprint(nums)        # {1, 2, 3}\nnums.add(4)\nnums.discard(2)\nprint(nums)        # {1, 3, 4}\n\n# Set operations\na = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\nprint(a & b)  # intersection: {3, 4}\nprint(a | b)  # union: {1, 2, 3, 4, 5, 6}\nprint(a - b)  # difference: {1, 2}'
              },
              {
                title: '3. List comprehensions',
                code: '# Standard loop\nsquares = []\nfor i in range(1, 6):\n    squares.append(i ** 2)\nprint(squares)   # [1, 4, 9, 16, 25]\n\n# List comprehension — same result, one line!\nsquares = [i**2 for i in range(1, 6)]\nprint(squares)\n\n# With filter\nevens = [i for i in range(20) if i % 2 == 0]\nprint(evens)     # [0, 2, 4, ..., 18]\n\n# Transform strings\nwords  = ["hello", "world", "python"]\ncapped = [w.capitalize() for w in words]\nprint(capped)    # [\'Hello\', \'World\', \'Python\']'
              }
            ]
          },
          {
            id: 7,
            title: 'Dictionaries',
            duration: '30 min',
            notes: 'A dictionary is like a real dictionary — every word (key) maps to a definition (value). In Python, dicts are everywhere: storing user data, counting occurrences, grouping related information, JSON responses.\n\n📌 Key Points:\n• {key: value} — keys must be unique and immutable (str, int, tuple work; list does not)\n• Access: d["key"] (raises KeyError if missing) or d.get("key", default) (safe)\n• d.keys(), d.values(), d.items() — iterate different ways\n• del d["key"] — removes a key\n• "key" in d — fast membership check\n• Python 3.7+ preserves insertion order\n• Dict comprehension: {k: v for k, v in something}\n\n🔑 Syntax:\n  person = {"name": "Alice", "age": 25}\n  person["city"] = "London"             # add/update\n  safe = person.get("country", "N/A")   # no KeyError\n\n💡 Tip: Always use .get(key, default) when the key might not be present — never crash with a KeyError.\n\n⚠️ Common Mistake: Using d["missing"] raises KeyError immediately. d.get("missing") returns None safely.',
            codeExamples: [
              {
                title: '1. Dictionary basics',
                code: 'person = {"name": "Alice", "age": 25, "city": "London"}\n\nprint(person["name"])                    # Alice\nprint(person.get("country", "Unknown"))  # Unknown (no KeyError)\n\n# Add / update\nperson["email"] = "alice@example.com"\nperson["age"]   = 26\n\n# Delete\ndel person["city"]\n\n# Membership check\nprint("name" in person)  # True\nprint("city" in person)  # False\n\nprint(person)'
              },
              {
                title: '2. Iterating and counting',
                code: 'scores = {"Alice": 92, "Bob": 78, "Charlie": 85}\n\nfor name in scores:\n    print(name)                  # keys\n\nfor score in scores.values():\n    print(score)                 # values\n\nfor name, score in scores.items():\n    print(f"{name}: {score}")    # both\n\n# Find best scorer\nbest = max(scores, key=lambda k: scores[k])\nprint(f"Top: {best} ({scores[best]})")  # Alice (92)\n\n# Count word frequency\nwords = ["hi","bye","hi","yes","bye","hi"]\ncount = {}\nfor w in words:\n    count[w] = count.get(w, 0) + 1\nprint(count)   # {\'hi\': 3, \'bye\': 2, \'yes\': 1}'
              },
              {
                title: '3. Nested dicts and comprehensions',
                code: 'students = {\n    "Alice": {"grade": "A", "score": 95},\n    "Bob":   {"grade": "B", "score": 82},\n}\n\nfor name, info in students.items():\n    print(f"{name}: {info[\'grade\']} ({info[\'score\']})")\n\n# Dict comprehension\nnums    = [1, 2, 3, 4, 5]\nsquares = {n: n**2 for n in nums}\nprint(squares)   # {1:1, 2:4, 3:9, 4:16, 5:25}\n\n# Filter into new dict\nhigh = {k: v for k, v in scores.items() if v >= 85}\nprint(high)      # {\'Alice\': 92, \'Charlie\': 85}'
              }
            ]
          },
          {
            id: 8,
            title: 'OOP in Python',
            duration: '45 min',
            notes: 'Python supports object-oriented programming with clean, readable syntax. A class is the blueprint; objects are the real instances. Python OOP uses self to refer to the current object and __init__ as the constructor.\n\n📌 Key Points:\n• class defines a blueprint\n• __init__(self, ...) is the constructor — runs when creating an object\n• self refers to the object itself — always the first parameter in methods\n• Instance attributes belong to one object; class attributes are shared by all\n• Inheritance: class Dog(Animal): gets all Animal behaviour automatically\n• @property — access a method like an attribute (no parentheses)\n• __str__ — controls what print(obj) shows\n\n🔑 Syntax:\n  class Dog:\n      def __init__(self, name):\n          self.name = name\n  d = Dog("Rex")\n\n💡 Tip: Always define __str__ so print(obj) shows something useful instead of memory addresses.\n\n⚠️ Common Mistake: Forgetting self as first method parameter → TypeError: takes 0 positional arguments but 1 was given.',
            codeExamples: [
              {
                title: '1. Class and objects',
                code: 'class Dog:\n    species = "Canis familiaris"   # shared by all Dogs\n\n    def __init__(self, name, breed):\n        self.name  = name    # unique to this Dog\n        self.breed = breed\n\n    def speak(self):\n        return f"{self.name} says: Woof!"\n\n    def __str__(self):\n        return f"Dog({self.name}, {self.breed})"\n\nd1 = Dog("Rex", "Labrador")\nd2 = Dog("Mia", "Poodle")\n\nprint(d1.speak())   # Rex says: Woof!\nprint(d2)           # Dog(Mia, Poodle)\nprint(Dog.species)  # Canis familiaris'
              },
              {
                title: '2. Inheritance',
                code: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f"{self.name} makes a sound."\n\nclass Dog(Animal):\n    def speak(self):    # override parent method\n        return f"{self.name} says: Woof!"\n\nclass Cat(Animal):\n    def speak(self):\n        return f"{self.name} says: Meow!"\n\nanimals = [Dog("Rex"), Cat("Mia"), Dog("Max")]\nfor a in animals:\n    print(a.speak())   # correct method for each type'
              },
              {
                title: '3. @property for computed attributes',
                code: 'import math\n\nclass Circle:\n    def __init__(self, radius):\n        self._radius = radius    # _ = private by convention\n\n    @property\n    def radius(self):\n        return self._radius\n\n    @radius.setter\n    def radius(self, value):\n        if value < 0:\n            raise ValueError("Radius cannot be negative!")\n        self._radius = value\n\n    @property\n    def area(self):\n        return math.pi * self._radius ** 2\n\nc = Circle(5)\nprint(c.radius)             # 5  (no parentheses!)\nprint(f"{c.area:.2f}")      # 78.54\nc.radius = 10\nprint(c.radius)             # 10'
              }
            ]
          }
        ]
      },
      {
        level: 'advanced',
        title: 'Advanced Python',
        lessons: [
          {
            id: 9,
            title: 'Decorators & Generators',
            duration: '50 min',
            notes: 'A decorator wraps a function with extra behaviour without changing its code — like adding bubble wrap to a gift without changing the gift. A generator produces values one at a time on demand, like a tap instead of a full bucket — massively memory-efficient.\n\n📌 Key Points:\n• Decorator: takes a function → returns a wrapped version with added behaviour\n• @decorator_name — clean syntax to apply\n• Common built-ins: @staticmethod, @classmethod, @property\n• Generator: uses yield instead of return; execution pauses until next()\n• Generators are lazy — no memory allocated until value is needed\n• Generator expression: (x for x in range(n)) — lazy list comprehension\n• itertools module has powerful built-in generators\n\n🔑 Syntax:\n  def my_dec(func):\n      def wrapper(*a, **kw): ...; return func(*a, **kw)\n      return wrapper\n\n  def gen(): yield 1; yield 2; yield 3\n\n💡 Tip: Generators are ideal for huge files, infinite sequences, or streaming data — never loads everything.\n\n⚠️ Common Mistake: Not using @functools.wraps(func) inside decorator hides the original function name and docstring.',
            codeExamples: [
              {
                title: '1. Decorator',
                code: 'import time, functools\n\ndef timer(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        start  = time.time()\n        result = func(*args, **kwargs)\n        print(f"{func.__name__} took {time.time()-start:.4f}s")\n        return result\n    return wrapper\n\n@timer\ndef slow_sum(n):\n    return sum(range(n))\n\nprint(slow_sum(1_000_000))\n# slow_sum took 0.043s\n# 499999500000'
              },
              {
                title: '2. Generator with yield',
                code: 'def countdown(n):\n    while n > 0:\n        yield n    # pause, send n, resume next call\n        n -= 1\n\nfor num in countdown(5):\n    print(num, end=" ")   # 5 4 3 2 1\nprint()\n\n# Infinite generator — no memory issue!\ndef fibonacci():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\n\nfib = fibonacci()\nfor _ in range(8):\n    print(next(fib), end=" ")  # 0 1 1 2 3 5 8 13'
              },
              {
                title: '3. Generator expressions vs list comprehensions',
                code: '# List comprehension — whole list in memory (~8 MB)\nlist_sq = [x**2 for x in range(1_000_000)]\n\n# Generator expression — one value at a time (~200 bytes!)\ngen_sq  = (x**2 for x in range(1_000_000))\n\nprint(sum(x**2 for x in range(10)))  # 285 — efficient!\n\n# Read a huge file without loading it all\ndef read_file_lines(filename):\n    with open(filename) as f:\n        for line in f:\n            yield line.strip()\n\n# for line in read_file_lines("huge.log"):\n#     print(line)  # processes one line at a time'
              }
            ]
          },
          {
            id: 10,
            title: 'Error Handling & Modules',
            duration: '35 min',
            notes: 'Error handling lets your program survive unexpected problems gracefully. Modules give you access to thousands of ready-made tools — no need to write everything from scratch.\n\n📌 Key Points:\n• try / except — catch exceptions before they crash the program\n• except ExceptionType as e — access the error details\n• finally — always runs; perfect for cleanup (close files, connections)\n• raise — throw your own exception\n• import module — bring in a module\'s tools\n• Standard library needs no install: math, os, sys, random, json, datetime\n• pip install package — add third-party packages\n\n🔑 Syntax:\n  try:\n      risky()\n  except ValueError as e:\n      print(e)\n  finally:\n      cleanup()\n\n💡 Tip: Use python -m venv venv to create a virtual environment — keeps each project\'s packages separate and clean.\n\n⚠️ Common Mistake: Naming your file math.py or os.py shadows the built-in module — Python finds yours first!',
            codeExamples: [
              {
                title: '1. try / except / finally',
                code: 'try:\n    num = int("abc")    # ValueError!\nexcept ValueError as e:\n    print(f"Cannot convert: {e}")\n\ntry:\n    x = int(input("Number: "))\n    print(10 / x)\nexcept ValueError:\n    print("That\'s not a number!")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero!")\nexcept Exception as e:\n    print(f"Unexpected: {e}")\nfinally:\n    print("Done — always executes.")'
              },
              {
                title: '2. Standard library modules',
                code: 'import math\nimport random\nfrom datetime import datetime\nimport os\n\nprint(math.sqrt(144))             # 12.0\nprint(math.ceil(4.2))             # 5\nprint(math.pi)                    # 3.14159...\n\nprint(random.randint(1, 100))     # random 1-100\nprint(random.choice(["a","b","c"]))\n\nnow = datetime.now()\nprint(now.strftime("%Y-%m-%d"))   # e.g. 2024-01-15\n\nprint(os.getcwd())                # current directory'
              },
              {
                title: '3. Custom exceptions',
                code: 'class AgeError(ValueError):\n    def __init__(self, age):\n        super().__init__(f"Invalid age: {age}. Must be 0-150.")\n        self.age = age\n\ndef validate_age(age):\n    if not isinstance(age, int):\n        raise TypeError("Age must be an integer")\n    if not (0 <= age <= 150):\n        raise AgeError(age)\n    return age\n\ntry:\n    validate_age(-5)\nexcept AgeError as e:\n    print(f"AgeError: {e}")\nexcept TypeError as e:\n    print(f"TypeError: {e}")'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'html',
    title: 'HTML',
    description: 'Build the skeleton of every webpage. Learn semantic markup, forms, accessibility, and modern HTML5 features.',
    icon: '🌐',
    color: '#e34f26',
    gradient: 'linear-gradient(135deg, #e34f26, #f06529)',
    lessonCount: 30,
    duration: '4 weeks',
    students: 22100,
    rating: 4.8,
    tags: ['Web', 'Frontend', 'Markup'],
    curriculum: [
      {
        level: 'beginner',
        title: 'HTML Fundamentals',
        lessons: [
          {
            id: 1,
            title: 'What is HTML & How Browsers Work',
            duration: '15 min',
            notes: 'Think of a webpage like a house: HTML is the bricks and structure (walls, floors, rooms), CSS is the paint and decor, and JavaScript is the electricity that makes things interactive. Browsers read your HTML file and draw the page based on your instructions.\n\n📌 Key Points:\n• HTML stands for HyperText Markup Language — it describes content with tags\n• Tags come in pairs: <tag> opens, </tag> closes — content lives between them\n• Some tags are self-closing: <br>, <img>, <input>\n• The browser reads HTML top to bottom and builds the page\n• Every webpage is an .html file — open it in any browser to see it rendered\n• HTML is NOT case-sensitive but lowercase is the standard\n\n🔑 Syntax:\n  <tagname attribute="value">Content</tagname>\n\n💡 Tip: Right-click any webpage → View Page Source to see real HTML in the wild.\n\n⚠️ Common Mistake: Forgetting to close tags. Unclosed tags break the layout in unpredictable ways — always close what you open.',
            codeExamples: [
              {
                title: '1. Minimal valid HTML page',
                code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, World!</h1>\n  <p>This is my first webpage.</p>\n</body>\n</html>'
              },
              {
                title: '2. Understanding tags and attributes',
                code: '<!-- This is an HTML comment — browser ignores it -->\n\n<!-- Opening and closing tags -->\n<p>This is a paragraph.</p>\n\n<!-- Self-closing tag -->\n<br />\n\n<!-- Tag with attribute -->\n<a href="https://google.com" target="_blank">Visit Google</a>\n\n<!-- Nested tags -->\n<p>This text has <strong>bold</strong> and <em>italic</em> parts.</p>'
              },
              {
                title: '3. Page structure explained',
                code: '<!DOCTYPE html>          <!-- tells browser this is HTML5 -->\n<html lang="en">         <!-- root element, lang for accessibility -->\n<head>                   <!-- metadata: not shown on page -->\n  <meta charset="UTF-8"> <!-- character encoding -->\n  <title>Page Title</title> <!-- shown in browser tab -->\n  <link rel="stylesheet" href="style.css"> <!-- CSS link -->\n</head>\n<body>                   <!-- everything visible goes here -->\n  <h1>Main Heading</h1>\n  <p>A paragraph of text.</p>\n  <script src="app.js"></script> <!-- JS at bottom of body -->\n</body>\n</html>'
              }
            ]
          },
          {
            id: 2,
            title: 'Headings, Paragraphs & Text',
            duration: '15 min',
            notes: 'Text is the most fundamental content on any webpage. HTML gives you six heading levels (like an outline in a document), paragraphs, and dozens of inline elements to style specific words.\n\n📌 Key Points:\n• h1 to h6 are headings — h1 is the biggest (most important), h6 is smallest\n• Use only ONE h1 per page — it\'s the main topic and helps SEO\n• p creates a paragraph — browsers add space above and below automatically\n• strong makes text bold and signals importance to screen readers\n• em makes text italic and signals emphasis\n• br inserts a line break (use sparingly — prefer CSS margin)\n• pre preserves whitespace and line breaks exactly as typed\n• HTML ignores extra spaces and line breaks in your source code\n\n🔑 Syntax:\n  <h1>Main Title</h1>\n  <p>A <strong>bold</strong> and <em>italic</em> paragraph.</p>\n\n💡 Tip: Use headings for document structure, not just to make text big. Screen readers and search engines read headings to understand page hierarchy.\n\n⚠️ Common Mistake: Skipping heading levels (h1 → h3 → h5) hurts accessibility. Go in order: h1, h2, h3...',
            codeExamples: [
              {
                title: '1. All six heading levels',
                code: '<h1>H1 — Page Title (use only once)</h1>\n<h2>H2 — Major Section</h2>\n<h3>H3 — Subsection</h3>\n<h4>H4 — Sub-subsection</h4>\n<h5>H5 — Minor heading</h5>\n<h6>H6 — Smallest heading</h6>'
              },
              {
                title: '2. Paragraphs and inline text elements',
                code: '<p>This is a regular paragraph. Browsers add space around it automatically.</p>\n\n<p>\n  You can make text <strong>bold (important)</strong>,\n  <em>italic (emphasized)</em>,\n  <mark>highlighted</mark>,\n  <del>strikethrough</del>,\n  <ins>underlined/inserted</ins>,\n  <sup>superscript</sup> or <sub>subscript</sub>.\n</p>\n\n<p>Need a line<br />break inside a paragraph? Use br.</p>\n\n<pre>\n  This text preserves\n    every space and\n      newline.\n</pre>'
              },
              {
                title: '3. Text grouping and semantic elements',
                code: '<!-- blockquote for quoted content -->\n<blockquote cite="https://example.com">\n  "The best way to learn programming is to write programs."\n</blockquote>\n\n<!-- code for inline code snippets -->\n<p>Use <code>print()</code> to output text in Python.</p>\n\n<!-- abbr for abbreviations -->\n<p><abbr title="HyperText Markup Language">HTML</abbr> is easy!</p>\n\n<!-- address for contact information -->\n<address>\n  Written by <a href="mailto:hi@example.com">Alice</a>.<br />\n  London, UK\n</address>'
              }
            ]
          },
          {
            id: 3,
            title: 'Links & Images',
            duration: '20 min',
            notes: 'Links and images are the building blocks of the web experience. A link connects your page to another resource; an image embeds a visual. Both use attributes to configure their behaviour.\n\n📌 Key Points:\n• <a href="url"> creates a clickable link\n• href can be: absolute URL, relative path, anchor (#id), or mailto:\n• target="_blank" opens link in a new tab (always add rel="noopener noreferrer" for security)\n• <img src="path" alt="description"> embeds an image\n• alt attribute is required — describes the image for screen readers and if image fails to load\n• width and height on img prevent layout shift while the page loads\n• Images load from: same folder (photo.jpg), subfolder (images/photo.jpg), or URL\n\n🔑 Syntax:\n  <a href="page.html">Click here</a>\n  <img src="photo.jpg" alt="A sunny beach" width="400" />\n\n💡 Tip: Relative paths (../about.html) are better than absolute paths for files that move with your site.\n\n⚠️ Common Mistake: Missing alt on images breaks accessibility. Always describe what the image shows — or use alt="" for purely decorative images.',
            codeExamples: [
              {
                title: '1. Anchor links',
                code: '<!-- External link -->\n<a href="https://google.com">Google</a>\n\n<!-- Open in new tab (secure way) -->\n<a href="https://github.com" target="_blank" rel="noopener noreferrer">\n  GitHub\n</a>\n\n<!-- Internal / relative link -->\n<a href="about.html">About Us</a>\n<a href="../index.html">Back to Home</a>\n\n<!-- Jump to section on same page -->\n<a href="#contact">Jump to Contact</a>\n<section id="contact">...</section>\n\n<!-- Email link -->\n<a href="mailto:hello@example.com">Email Us</a>\n\n<!-- Phone link -->\n<a href="tel:+447911123456">Call Us</a>'
              },
              {
                title: '2. Images',
                code: '<!-- Basic image -->\n<img src="photo.jpg" alt="Sunset over the ocean" />\n\n<!-- With size (prevents layout shift) -->\n<img\n  src="profile.jpg"\n  alt="Alice smiling at camera"\n  width="200"\n  height="200"\n/>\n\n<!-- Image from URL -->\n<img\n  src="https://via.placeholder.com/400x200"\n  alt="Placeholder image"\n/>\n\n<!-- Decorative image (alt="" tells screen readers to skip it) -->\n<img src="divider.png" alt="" />\n\n<!-- Figure with caption -->\n<figure>\n  <img src="chart.png" alt="Sales chart Q4 2024" />\n  <figcaption>Sales grew 42% in Q4 2024.</figcaption>\n</figure>'
              },
              {
                title: '3. Image as a link and responsive images',
                code: '<!-- Clickable image -->\n<a href="gallery.html">\n  <img src="thumbnail.jpg" alt="View full gallery" />\n</a>\n\n<!-- Responsive image — browser picks best size -->\n<img\n  src="photo-small.jpg"\n  srcset="photo-small.jpg 480w,\n          photo-medium.jpg 800w,\n          photo-large.jpg 1200w"\n  sizes="(max-width: 600px) 480px,\n         (max-width: 900px) 800px,\n         1200px"\n  alt="Responsive landscape photo"\n/>'
              }
            ]
          },
          {
            id: 4,
            title: 'Lists & Tables',
            duration: '20 min',
            notes: 'Lists and tables are two fundamental ways to organize information. Lists work for collections of items; tables work for structured, relational data (like a spreadsheet). Both are misused frequently — tables are NOT for page layout.\n\n📌 Key Points:\n• ul (unordered list) shows bullet points\n• ol (ordered list) shows numbered items\n• li is a list item — must be a direct child of ul or ol\n• Lists can be nested — an li can contain another ul or ol\n• table → thead/tbody/tfoot → tr (row) → th (header cell) / td (data cell)\n• colspan="n" makes a cell span n columns; rowspan="n" spans n rows\n• Use tables only for tabular data, never for page layout\n• caption describes the table for accessibility\n\n🔑 Syntax:\n  <ul><li>Item</li></ul>\n  <table><tr><th>Header</th><td>Data</td></tr></table>\n\n💡 Tip: Always add a caption to your table — it acts like an alt attribute for the table\'s purpose.\n\n⚠️ Common Mistake: Using tables for layout (old-school technique). Use CSS Flexbox or Grid instead.',
            codeExamples: [
              {
                title: '1. Unordered, ordered, and nested lists',
                code: '<!-- Unordered list (bullet points) -->\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>\n\n<!-- Ordered list (numbered) -->\n<ol>\n  <li>Install VS Code</li>\n  <li>Create index.html</li>\n  <li>Open in browser</li>\n</ol>\n\n<!-- Nested list -->\n<ul>\n  <li>Frontend\n    <ul>\n      <li>HTML</li>\n      <li>CSS</li>\n    </ul>\n  </li>\n  <li>Backend\n    <ul>\n      <li>Node.js</li>\n      <li>Python</li>\n    </ul>\n  </li>\n</ul>'
              },
              {
                title: '2. Basic table',
                code: '<table border="1">\n  <caption>Student Scores</caption>\n\n  <thead>\n    <tr>\n      <th>Name</th>\n      <th>Subject</th>\n      <th>Score</th>\n    </tr>\n  </thead>\n\n  <tbody>\n    <tr>\n      <td>Alice</td>\n      <td>Math</td>\n      <td>95</td>\n    </tr>\n    <tr>\n      <td>Bob</td>\n      <td>Science</td>\n      <td>87</td>\n    </tr>\n  </tbody>\n\n  <tfoot>\n    <tr>\n      <td colspan="2">Average</td>\n      <td>91</td>\n    </tr>\n  </tfoot>\n</table>'
              },
              {
                title: '3. colspan and rowspan',
                code: '<table border="1">\n  <tr>\n    <th colspan="3">Monthly Sales Report</th>  <!-- spans 3 cols -->\n  </tr>\n  <tr>\n    <th>Month</th>\n    <th>Units</th>\n    <th>Revenue</th>\n  </tr>\n  <tr>\n    <td rowspan="2">Q1</td>  <!-- spans 2 rows -->\n    <td>January</td>\n    <td>$5,200</td>\n  </tr>\n  <tr>\n    <!-- Q1 cell is here but spanned from above -->\n    <td>February</td>\n    <td>$6,100</td>\n  </tr>\n</table>'
              }
            ]
          },
          {
            id: 5,
            title: 'Forms & Inputs',
            duration: '25 min',
            notes: 'Forms are how users send data to your server — login pages, contact forms, search bars, checkout flows. HTML provides a rich set of input types that handle validation, mobile keyboards, and accessibility automatically.\n\n📌 Key Points:\n• form wraps all inputs; action is where data goes; method is GET or POST\n• input is self-closing; type attribute controls what it is\n• label must link to its input via for="inputId" (or wrap the input)\n• name attribute on inputs is what the server receives as the key\n• required, min, max, maxlength — built-in validation without JavaScript\n• button type="submit" sends the form; type="reset" clears it; type="button" does nothing by default\n• select creates a dropdown; textarea creates a multi-line text box\n\n🔑 Syntax:\n  <form action="/submit" method="POST">\n    <label for="name">Name:</label>\n    <input type="text" id="name" name="name" required />\n    <button type="submit">Send</button>\n  </form>\n\n💡 Tip: Always link label to input with for/id — it doubles the click target and helps screen readers.\n\n⚠️ Common Mistake: Using type="text" for everything. Use type="email", type="number", type="tel" — browsers validate them and mobile devices show the right keyboard.',
            codeExamples: [
              {
                title: '1. Common input types',
                code: '<form>\n  <!-- Text -->\n  <input type="text"     placeholder="Your name" />\n\n  <!-- Email — validated automatically -->\n  <input type="email"    placeholder="you@email.com" />\n\n  <!-- Password — hides characters -->\n  <input type="password" placeholder="Password" />\n\n  <!-- Number with min/max -->\n  <input type="number"   min="0" max="100" value="50" />\n\n  <!-- Date picker -->\n  <input type="date" />\n\n  <!-- Color picker -->\n  <input type="color" value="#6c63ff" />\n\n  <!-- File upload -->\n  <input type="file" accept="image/*" />\n\n  <!-- Range slider -->\n  <input type="range" min="0" max="100" step="5" />\n</form>'
              },
              {
                title: '2. Full contact form',
                code: '<form action="/contact" method="POST">\n  <div>\n    <label for="fullname">Full Name *</label>\n    <input type="text" id="fullname" name="fullname"\n           placeholder="Alice Smith" required />\n  </div>\n\n  <div>\n    <label for="email">Email *</label>\n    <input type="email" id="email" name="email"\n           placeholder="alice@example.com" required />\n  </div>\n\n  <div>\n    <label for="message">Message *</label>\n    <textarea id="message" name="message"\n              rows="5" placeholder="Your message..."\n              required></textarea>\n  </div>\n\n  <button type="submit">Send Message</button>\n  <button type="reset">Clear</button>\n</form>'
              },
              {
                title: '3. Select, radio, and checkbox',
                code: '<!-- Dropdown -->\n<label for="country">Country:</label>\n<select id="country" name="country">\n  <option value="">-- Choose --</option>\n  <option value="us">United States</option>\n  <option value="uk" selected>United Kingdom</option>\n  <option value="au">Australia</option>\n</select>\n\n<!-- Radio buttons (single choice) -->\n<p>Gender:</p>\n<label><input type="radio" name="gender" value="m" /> Male</label>\n<label><input type="radio" name="gender" value="f" /> Female</label>\n\n<!-- Checkboxes (multiple choices) -->\n<p>Skills:</p>\n<label><input type="checkbox" name="skill" value="html" /> HTML</label>\n<label><input type="checkbox" name="skill" value="css"  /> CSS</label>\n<label><input type="checkbox" name="skill" value="js"   /> JavaScript</label>'
              }
            ]
          },
          {
            id: 6,
            title: 'Semantic HTML',
            duration: '20 min',
            notes: 'Semantic HTML means using tags that describe the meaning of content, not just how it looks. Instead of ten nested divs, you use header, nav, main, section, article, aside, and footer. Screen readers, search engines, and your future self all benefit.\n\n📌 Key Points:\n• header — top of page or section (logo, nav)\n• nav — navigation links\n• main — the primary content (only one per page)\n• section — a thematic grouping with a heading\n• article — self-contained content (blog post, news item)\n• aside — sidebar content related to but separate from main\n• footer — bottom of page or section\n• div and span are non-semantic — use them only when no semantic tag fits\n• Use semantic tags → better SEO, better accessibility, cleaner code\n\n🔑 Syntax:\n  <header> <nav> <main> <section> <article> <aside> <footer>\n\n💡 Tip: Think of semantic tags as labeling boxes for movers. "Fragile" vs "Books" — anyone can understand what goes where.\n\n⚠️ Common Mistake: Putting everything in divs. Ask "what is this content?" — a navigation, an article, a sidebar? Use the right tag.',
            codeExamples: [
              {
                title: '1. Semantic page structure',
                code: '<!DOCTYPE html>\n<html lang="en">\n<head><title>Blog</title></head>\n<body>\n\n  <header>\n    <h1>My Blog</h1>\n    <nav>\n      <a href="/">Home</a>\n      <a href="/about">About</a>\n      <a href="/contact">Contact</a>\n    </nav>\n  </header>\n\n  <main>\n    <section>\n      <h2>Latest Posts</h2>\n      <article>\n        <h3>How I Learned HTML</h3>\n        <p>Published: <time datetime="2024-01-15">Jan 15, 2024</time></p>\n        <p>It all started with a simple webpage...</p>\n      </article>\n    </section>\n\n    <aside>\n      <h3>About the Author</h3>\n      <p>Alice is a web developer based in London.</p>\n    </aside>\n  </main>\n\n  <footer>\n    <p>&copy; 2024 My Blog</p>\n  </footer>\n\n</body>\n</html>'
              },
              {
                title: '2. div vs semantic tags comparison',
                code: '<!-- BAD — no semantic meaning -->\n<div class="header">\n  <div class="nav">\n    <div class="nav-item"><a href="/">Home</a></div>\n  </div>\n</div>\n<div class="content">\n  <div class="post">...</div>\n</div>\n<div class="footer">...</div>\n\n<!-- GOOD — semantic meaning is clear -->\n<header>\n  <nav>\n    <a href="/">Home</a>\n  </nav>\n</header>\n<main>\n  <article>...</article>\n</main>\n<footer>...</footer>'
              },
              {
                title: '3. ARIA attributes for accessibility',
                code: '<!-- role and aria-label help screen readers -->\n<button aria-label="Close dialog">\n  <span aria-hidden="true">&times;</span>\n</button>\n\n<!-- aria-required, aria-invalid for forms -->\n<input\n  type="text"\n  aria-required="true"\n  aria-label="Search products"\n  aria-describedby="search-hint"\n/>\n<small id="search-hint">Enter at least 3 characters</small>\n\n<!-- Skip navigation link for keyboard users -->\n<a href="#main-content" class="skip-link">Skip to main content</a>\n<main id="main-content">...</main>'
              }
            ]
          }
        ]
      },
      {
        level: 'intermediate',
        title: 'HTML5 & Forms',
        lessons: [
          {
            id: 7,
            title: 'HTML5 Media: Audio, Video & Canvas',
            duration: '30 min',
            notes: 'HTML5 introduced native media elements — no plugins, no Flash required. You can embed audio, video, and even draw graphics with JavaScript using the canvas element.\n\n📌 Key Points:\n• video embeds video; audio embeds sound — both are self-contained\n• controls attribute shows play/pause/volume UI automatically\n• autoplay muted is needed for autoplay (browsers block autoplay with sound)\n• Multiple source children give fallback formats (mp4, webm, ogg)\n• poster on video shows an image before the video loads\n• canvas is a blank drawing board — JavaScript draws on it\n• figure + figcaption wrap media with a caption semantically\n\n🔑 Syntax:\n  <video src="clip.mp4" controls></video>\n  <audio src="song.mp3" controls></audio>\n  <canvas id="c" width="400" height="300"></canvas>\n\n💡 Tip: Always provide multiple video formats — mp4 works everywhere but webm is smaller.\n\n⚠️ Common Mistake: Using autoplay without muted. Browsers block autoplay with sound to protect users — add muted attribute.',
            codeExamples: [
              {
                title: '1. Video element',
                code: '<!-- Basic video -->\n<video src="clip.mp4" controls width="640" height="360">\n  Your browser does not support the video tag.\n</video>\n\n<!-- Multiple formats + poster image -->\n<video\n  controls\n  width="640"\n  height="360"\n  poster="thumbnail.jpg"\n  preload="metadata"\n>\n  <source src="clip.mp4"  type="video/mp4" />\n  <source src="clip.webm" type="video/webm" />\n  <p>Your browser cannot play this video.\n     <a href="clip.mp4">Download it</a> instead.\n  </p>\n</video>\n\n<!-- Autoplay (must be muted) -->\n<video src="loop.mp4" autoplay muted loop playsinline></video>'
              },
              {
                title: '2. Audio element',
                code: '<!-- Basic audio player -->\n<audio src="podcast.mp3" controls></audio>\n\n<!-- Multiple formats -->\n<audio controls>\n  <source src="song.mp3" type="audio/mpeg" />\n  <source src="song.ogg" type="audio/ogg" />\n  Your browser does not support audio.\n</audio>\n\n<!-- Audio with options -->\n<audio\n  src="background.mp3"\n  controls\n  loop\n  preload="none"\n></audio>'
              },
              {
                title: '3. Canvas with JavaScript drawing',
                code: '<canvas id="myCanvas" width="400" height="200"\n        style="border:1px solid #ccc"></canvas>\n\n<script>\n  const canvas = document.getElementById("myCanvas");\n  const ctx    = canvas.getContext("2d");\n\n  // Draw a filled rectangle\n  ctx.fillStyle = "#6c63ff";\n  ctx.fillRect(20, 20, 150, 100);\n\n  // Draw a circle\n  ctx.beginPath();\n  ctx.arc(300, 100, 60, 0, Math.PI * 2);\n  ctx.fillStyle = "#ff6584";\n  ctx.fill();\n\n  // Draw text\n  ctx.font = "24px Arial";\n  ctx.fillStyle = "#fff";\n  ctx.fillText("Canvas!", 30, 80);\n</script>'
              }
            ]
          },
          {
            id: 8,
            title: 'HTML Meta, SEO & Performance',
            duration: '25 min',
            notes: 'The head section of your HTML page is invisible to the user but critical for search engines, social sharing, and browser behaviour. Good meta tags mean better Google rankings and nicer social media previews.\n\n📌 Key Points:\n• title — shown in browser tab and Google search results (50-60 characters ideal)\n• meta description — shown under title in Google (150-160 characters ideal)\n• viewport meta — essential for mobile responsiveness\n• Open Graph (og:) tags — control how your page appears on Facebook, Twitter, LinkedIn\n• Preload/prefetch hints speed up resource loading\n• defer on script tags loads JavaScript without blocking page render\n• lang attribute on html helps screen readers and search engines\n\n🔑 Syntax:\n  <meta name="description" content="..." />\n  <meta property="og:title" content="..." />\n\n💡 Tip: Put scripts at the bottom of body or use defer — they block rendering if placed in head without it.\n\n⚠️ Common Mistake: Missing viewport meta makes your site look zoomed-out on mobile and Google penalizes it.',
            codeExamples: [
              {
                title: '1. Essential meta tags',
                code: '<head>\n  <meta charset="UTF-8" />\n\n  <!-- Mobile responsiveness — ALWAYS include -->\n  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n\n  <!-- Page title — shown in tab and search results -->\n  <title>Learn HTML in 30 Days | V-Code</title>\n\n  <!-- SEO description -->\n  <meta name="description"\n        content="Master HTML from zero to hero with hands-on projects. Free beginner course." />\n\n  <!-- Author -->\n  <meta name="author" content="V-Code Team" />\n\n  <!-- Prevent search engine indexing (for staging sites) -->\n  <!-- <meta name="robots" content="noindex, nofollow" /> -->\n</head>'
              },
              {
                title: '2. Open Graph tags (social sharing)',
                code: '<head>\n  <!-- These control how your page looks when shared on social media -->\n\n  <meta property="og:title"       content="Learn HTML Free | V-Code" />\n  <meta property="og:description" content="Master HTML from zero with projects." />\n  <meta property="og:image"       content="https://mysite.com/preview.png" />\n  <meta property="og:url"         content="https://mysite.com/html-course" />\n  <meta property="og:type"        content="website" />\n\n  <!-- Twitter Card -->\n  <meta name="twitter:card"  content="summary_large_image" />\n  <meta name="twitter:title" content="Learn HTML Free | V-Code" />\n</head>'
              },
              {
                title: '3. Performance hints',
                code: '<head>\n  <!-- Preconnect to external domains early -->\n  <link rel="preconnect" href="https://fonts.googleapis.com" />\n\n  <!-- Preload critical resources -->\n  <link rel="preload" href="hero-image.webp" as="image" />\n  <link rel="preload" href="main.css" as="style" />\n\n  <!-- CSS in head (render-blocking is OK for CSS) -->\n  <link rel="stylesheet" href="styles.css" />\n\n  <!-- Favicon -->\n  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />\n</head>\n\n<body>\n  <!-- Content here -->\n\n  <!-- Scripts at bottom with defer — non-blocking -->\n  <script src="app.js" defer></script>\n</body>'
              }
            ]
          }
        ]
      },
      {
        level: 'advanced',
        title: 'Advanced HTML',
        lessons: [
          {
            id: 9,
            title: 'Accessibility & ARIA',
            duration: '35 min',
            notes: 'About 15% of the world has some form of disability. Accessible HTML means your site works for everyone — blind users with screen readers, keyboard-only users, those with colour blindness. It\'s also legally required in many countries.\n\n📌 Key Points:\n• Screen readers read page content aloud using HTML semantics\n• Keyboard users navigate with Tab, Shift+Tab, Enter, Space, Arrow keys\n• ARIA (Accessible Rich Internet Applications) adds semantic meaning where HTML falls short\n• role attribute defines the widget type: role="dialog", role="tab"\n• aria-label provides a text label for elements with no visible text\n• aria-hidden="true" hides decorative elements from screen readers\n• aria-expanded, aria-selected track dynamic state\n• Color contrast ratio must be at least 4.5:1 for normal text (WCAG AA)\n\n🔑 Syntax:\n  <button aria-label="Close">&times;</button>\n  <div role="dialog" aria-modal="true" aria-labelledby="titleId">\n\n💡 Tip: Test your site by navigating with only the keyboard (Tab key). If you can\'t reach every element, it\'s not accessible.\n\n⚠️ Common Mistake: Using div with onclick instead of a real button. Screen readers don\'t know divs are clickable — always use the right semantic element first.',
            codeExamples: [
              {
                title: '1. Accessible navigation and skip links',
                code: '<!-- Skip link — allows keyboard users to jump past nav -->\n<a href="#main" class="skip-link">Skip to main content</a>\n\n<nav aria-label="Primary navigation">\n  <ul>\n    <li><a href="/" aria-current="page">Home</a></li>  <!-- current page -->\n    <li><a href="/about">About</a></li>\n    <li><a href="/contact">Contact</a></li>\n  </ul>\n</nav>\n\n<main id="main">\n  <h1>Welcome</h1>\n  <!-- content -->\n</main>'
              },
              {
                title: '2. Accessible form',
                code: '<form>\n  <!-- label always linked to input -->\n  <div>\n    <label for="email">Email address *</label>\n    <input\n      type="email"\n      id="email"\n      name="email"\n      required\n      aria-required="true"\n      aria-describedby="email-hint email-error"\n    />\n    <small id="email-hint">We\'ll never share your email.</small>\n    <span id="email-error" role="alert" aria-live="polite"></span>\n  </div>\n\n  <!-- Icon button needs a label -->\n  <button type="submit" aria-label="Submit contact form">\n    <i class="fas fa-paper-plane" aria-hidden="true"></i>\n    Send\n  </button>\n</form>'
              },
              {
                title: '3. ARIA roles for dynamic widgets',
                code: '<!-- Tab widget -->\n<div role="tablist" aria-label="Course sections">\n  <button role="tab" aria-selected="true"  aria-controls="panel1" id="tab1">Overview</button>\n  <button role="tab" aria-selected="false" aria-controls="panel2" id="tab2">Lessons</button>\n</div>\n\n<div role="tabpanel" id="panel1" aria-labelledby="tab1">\n  <p>Course overview content...</p>\n</div>\n<div role="tabpanel" id="panel2" aria-labelledby="tab2" hidden>\n  <p>Lessons list...</p>\n</div>\n\n<!-- Alert for live updates -->\n<div role="alert" aria-live="assertive">\n  <!-- Screen reader announces changes here immediately -->\n</div>'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'css',
    title: 'CSS',
    description: 'Transform plain HTML into beautiful, responsive designs. Master Flexbox, Grid, animations, and modern CSS techniques.',
    icon: '🎨',
    color: '#264de4',
    gradient: 'linear-gradient(135deg, #264de4, #2965f1)',
    lessonCount: 35,
    duration: '6 weeks',
    students: 19400,
    rating: 4.8,
    tags: ['Design', 'Responsive', 'Animation'],
    curriculum: [
      {
        level: 'beginner',
        title: 'CSS Basics',
        lessons: [
          {
            id: 1,
            title: 'Introduction to CSS',
            duration: '15 min',
            notes: 'If HTML is the skeleton of a webpage, CSS is the skin, clothes, and makeup. CSS (Cascading Style Sheets) controls every visual aspect: colors, fonts, spacing, layout, and animations.\n\n📌 Key Points:\n• CSS rules: selector { property: value; }\n• Three ways to add CSS: inline, internal (<style>), external (.css file — preferred)\n• Cascade: when multiple rules match, the most specific one wins\n• Inheritance: some properties (like font-family) pass down to child elements\n• The browser has default styles — CSS resets remove them for consistency\n• Comments: /* This is a CSS comment */\n\n🔑 Syntax:\n  selector {\n    property: value;\n    another-property: value;\n  }\n\n💡 Tip: Always use an external stylesheet (link rel="stylesheet") — keeps HTML clean and lets one CSS file style all pages.\n\n⚠️ Common Mistake: Inline styles (style="color:red") are hard to maintain and override everything. Use classes instead.',
            codeExamples: [
              {
                title: '1. Three ways to add CSS',
                code: '<!-- 1. Inline (worst — avoid) -->\n<p style="color: red; font-size: 18px;">Inline styled text</p>\n\n<!-- 2. Internal (OK for small projects) -->\n<head>\n  <style>\n    p { color: blue; font-size: 16px; }\n  </style>\n</head>\n\n<!-- 3. External (BEST — link in head) -->\n<head>\n  <link rel="stylesheet" href="styles.css" />\n</head>\n\n/* styles.css */\np {\n  color: green;\n  font-size: 16px;\n  line-height: 1.6;\n}'
              },
              {
                title: '2. Basic selectors',
                code: '/* Element selector — targets ALL paragraphs */\np {\n  color: #333;\n  font-size: 16px;\n}\n\n/* Class selector — targets elements with class="card" */\n.card {\n  background: white;\n  border-radius: 8px;\n  padding: 20px;\n}\n\n/* ID selector — targets ONE element with id="hero" */\n#hero {\n  background: #6c63ff;\n  color: white;\n}\n\n/* Multiple selectors — apply same rule to several */\nh1, h2, h3 {\n  font-family: "Inter", sans-serif;\n}\n\n/* Descendant — only p inside .card */\n.card p {\n  margin: 0;\n}'
              },
              {
                title: '3. Cascade and specificity',
                code: '/* Specificity order (low to high):\n   element < class < id < inline style\n*/\n\n/* Specificity: 0-0-1 (one element) */\np { color: black; }\n\n/* Specificity: 0-1-0 (one class) — wins over element */\n.text { color: blue; }\n\n/* Specificity: 1-0-0 (one id) — wins over class */\n#intro { color: red; }\n\n/* !important overrides everything — use sparingly! */\n.override { color: green !important; }\n\n/* Later rules beat earlier rules at same specificity */\np { color: black; }\np { color: purple; }  /* purple wins */'
              }
            ]
          },
          {
            id: 2,
            title: 'Colors & Typography',
            duration: '20 min',
            notes: 'Color and typography are the two most powerful visual design tools. The right combination makes a site feel professional and readable; wrong choices make it feel amateur or inaccessible.\n\n📌 Key Points:\n• Colors: named (red), hex (#ff0000), rgb(255,0,0), hsl(0,100%,50%), rgba (with opacity)\n• hsl is most intuitive for designers: hue (0-360°), saturation %, lightness %\n• font-family: specify multiple fallbacks — first available is used\n• Google Fonts: free, fast, thousands of fonts\n• font-size: use rem (relative to root) for scalability, px for fixed sizes\n• line-height: 1.5-1.6 is ideal for body text readability\n• font-weight: 400=normal, 700=bold\n• text-align: left (default), center, right, justify\n\n🔑 Syntax:\n  color: #6c63ff;\n  font-family: "Inter", sans-serif;\n  font-size: 1rem;\n  line-height: 1.6;\n\n💡 Tip: Use rem for font sizes so the whole site scales correctly when users change their browser font size.\n\n⚠️ Common Mistake: Low color contrast makes text unreadable. Use a contrast checker tool to ensure 4.5:1 ratio minimum.',
            codeExamples: [
              {
                title: '1. Color formats',
                code: '/* Named color */\n.box1 { color: coral; background-color: lightyellow; }\n\n/* Hex — #RRGGBB */\n.box2 { color: #ff6584; background: #0d0d1a; }\n\n/* RGB */\n.box3 { color: rgb(108, 99, 255); }\n\n/* RGBA — with opacity (0=transparent, 1=solid) */\n.box4 { background: rgba(108, 99, 255, 0.15); }\n\n/* HSL — Hue(0-360) Saturation% Lightness% */\n.box5 { color: hsl(245, 100%, 70%); }\n\n/* CSS custom property (variable) */\n:root {\n  --accent: #6c63ff;\n  --text:   #e0e0e0;\n}\n.box6 { color: var(--accent); }'
              },
              {
                title: '2. Typography properties',
                code: 'body {\n  font-family: "Inter", "Segoe UI", Arial, sans-serif;\n  font-size: 16px;        /* base size */\n  line-height: 1.6;       /* 1.5-1.6 is ideal for readability */\n  color: #1a1a2e;\n}\n\nh1 {\n  font-size: 2.5rem;      /* 2.5x root font size */\n  font-weight: 800;\n  letter-spacing: -0.5px; /* tighter for headings */\n  line-height: 1.2;\n}\n\np {\n  font-size: 1rem;        /* 16px */\n  font-weight: 400;\n  max-width: 65ch;        /* limit line length for readability */\n}\n\n.code {\n  font-family: "JetBrains Mono", "Courier New", monospace;\n  font-size: 0.875rem;\n}'
              },
              {
                title: '3. Google Fonts and text utilities',
                code: '/* In HTML head: */\n/* <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet" /> */\n\nbody {\n  font-family: "Inter", sans-serif;\n}\n\n/* Text utilities */\n.uppercase   { text-transform: uppercase; }\n.capitalize  { text-transform: capitalize; }\n.center      { text-align: center; }\n.truncate {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;  /* shows ... when text overflows */\n}\n\n/* Text decoration */\na              { text-decoration: none; }     /* remove underline */\na:hover        { text-decoration: underline; }\n.strikethrough { text-decoration: line-through; }'
              }
            ]
          },
          {
            id: 3,
            title: 'The Box Model',
            duration: '25 min',
            notes: 'Every HTML element is a box. The Box Model is the most fundamental CSS concept — understanding it unlocks control over spacing, sizing, and layout. Without it, why elements are the wrong size is a mystery.\n\n📌 Key Points:\n• Content — the actual text or image inside\n• Padding — space INSIDE the border (between content and border)\n• Border — the line around the element\n• Margin — space OUTSIDE the border (between this element and others)\n• box-sizing: border-box — makes width include padding and border (use this always!)\n• Default box-sizing: content-box means width=content only — padding makes it bigger\n• display: block takes full width; display: inline only takes content width\n• overflow: hidden, scroll, or auto controls what happens when content exceeds the box\n\n🔑 Syntax:\n  .box {\n    padding: 20px;\n    margin: 10px;\n    border: 2px solid red;\n    box-sizing: border-box;\n  }\n\n💡 Tip: Set * { box-sizing: border-box; } globally — it makes sizing predictable and is used by every modern CSS framework.\n\n⚠️ Common Mistake: Setting width: 100% then adding padding — without border-box, the element overflows its container.',
            codeExamples: [
              {
                title: '1. Box model properties',
                code: '/* The universal box-sizing fix — put this at top of every CSS file */\n* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\n.card {\n  width: 300px;\n  padding: 20px;            /* inner space: top right bottom left */\n  border: 2px solid #6c63ff;\n  margin: 16px auto;        /* 16px top/bottom, centered horizontally */\n  border-radius: 12px;      /* rounded corners */\n  background: white;\n}'
              },
              {
                title: '2. Padding and margin shorthand',
                code: '/* Shorthand: top right bottom left (clockwise) */\n.box {\n  padding: 10px 20px 10px 20px;   /* all four sides */\n  padding: 10px 20px;              /* top/bottom | left/right */\n  padding: 10px;                   /* all four sides equal */\n}\n\n/* Individual sides */\n.box {\n  padding-top:    10px;\n  padding-right:  20px;\n  padding-bottom: 10px;\n  padding-left:   20px;\n}\n\n/* Auto margin centers block elements */\n.centered {\n  width: 600px;\n  margin: 0 auto;  /* top/bottom 0, left/right auto = centered */\n}'
              },
              {
                title: '3. Display and overflow',
                code: '/* display controls how the element flows */\n.block   { display: block; }   /* full width, starts new line */\n.inline  { display: inline; }  /* inline, no width/height */\n.inblock { display: inline-block; } /* inline + width/height work */\n.hidden  { display: none; }    /* removed from layout */\n\n/* overflow — what happens when content is too big */\n.box1 { overflow: visible; }  /* default — content leaks out */\n.box2 { overflow: hidden;  }  /* clips content */\n.box3 { overflow: scroll;  }  /* always shows scrollbar */\n.box4 { overflow: auto;    }  /* scrollbar only if needed */\n\n/* Limit text to N lines */\n.clamp {\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}'
              }
            ]
          },
          {
            id: 4,
            title: 'Selectors & Pseudo-classes',
            duration: '20 min',
            notes: 'CSS selectors determine which elements get styled. Beyond basic class and element selectors, pseudo-classes let you style elements based on their state (hover, focus, first child) without JavaScript.\n\n📌 Key Points:\n• :hover — styles when mouse is over element\n• :focus — styles when element is focused (keyboard or click)\n• :active — styles during click/press\n• :nth-child(n) — targets the nth child element\n• :first-child, :last-child — first or last child\n• :not(selector) — targets elements that DON\'T match\n• ::before and ::after — pseudo-elements that insert content\n• > child combinator: .parent > .child (direct children only)\n• + adjacent sibling: h1 + p (p immediately after h1)\n\n🔑 Syntax:\n  button:hover { background: blue; }\n  input:focus  { border-color: #6c63ff; }\n  li:nth-child(odd) { background: #f5f5f5; }\n\n💡 Tip: :focus-visible styles focus only for keyboard users — keeps the UI clean for mouse users while remaining accessible.\n\n⚠️ Common Mistake: Never remove outline without providing an alternative focus style — keyboard users lose navigation.',
            codeExamples: [
              {
                title: '1. Hover, focus, and active',
                code: '/* Hover state */\n.btn {\n  background: #6c63ff;\n  color: white;\n  padding: 10px 24px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.3s ease, transform 0.2s ease;\n}\n.btn:hover  { background: #5753d6; transform: translateY(-2px); }\n.btn:active { transform: translateY(0); }\n\n/* Focus for inputs */\ninput {\n  border: 1px solid #ccc;\n  border-radius: 6px;\n  padding: 10px;\n  outline: none;\n  transition: border-color 0.3s;\n}\ninput:focus { border-color: #6c63ff; box-shadow: 0 0 0 3px rgba(108,99,255,0.2); }'
              },
              {
                title: '2. nth-child and structural selectors',
                code: '/* Every other row in a table */\ntr:nth-child(even) { background: #f8f8f8; }\ntr:nth-child(odd)  { background: white;   }\n\n/* First and last items */\nli:first-child { border-top: none; }\nli:last-child  { border-bottom: none; }\n\n/* Every 3rd element */\n.grid-item:nth-child(3n) { background: lavender; }\n\n/* Not selector */\n.btn:not(.disabled):hover { background: blue; }\n\n/* Direct child only */\n.nav > li { display: inline-block; }\n\n/* Adjacent sibling */\nh2 + p { font-size: 1.1rem; margin-top: 0; }'
              },
              {
                title: '3. ::before and ::after pseudo-elements',
                code: '/* Add content before/after without touching HTML */\n.required::after {\n  content: " *";\n  color: #ff6584;\n}\n\n/* Decorative arrow on links */\n.arrow-link::after {\n  content: " →";\n  transition: transform 0.2s;\n  display: inline-block;\n}\n.arrow-link:hover::after {\n  transform: translateX(4px);\n}\n\n/* Clearfix hack (old-school float clearing) */\n.clearfix::after {\n  content: "";\n  display: table;\n  clear: both;\n}\n\n/* Decorative line under heading */\nh2::after {\n  content: "";\n  display: block;\n  width: 50px;\n  height: 3px;\n  background: #6c63ff;\n  margin-top: 8px;\n}'
              }
            ]
          }
        ]
      },
      {
        level: 'intermediate',
        title: 'Layout: Flexbox & Grid',
        lessons: [
          {
            id: 5,
            title: 'Flexbox',
            duration: '40 min',
            notes: 'Flexbox is the most useful CSS layout tool for 1D arrangements — a row or a column. Before Flexbox, centering something vertically required CSS hacks. Now it\'s one line: align-items: center.\n\n📌 Key Points:\n• Apply display: flex to the PARENT (flex container) — children become flex items\n• flex-direction: row (default) or column\n• justify-content — aligns along main axis (horizontal in row)\n• align-items — aligns along cross axis (vertical in row)\n• flex-wrap: wrap — items wrap to next line when they don\'t fit\n• gap — space between flex items (much better than margins)\n• flex: 1 on an item makes it grow to fill available space\n• align-self overrides align-items for a specific child\n\n🔑 Syntax:\n  .container { display: flex; justify-content: center; align-items: center; }\n\n💡 Tip: gap is the modern replacement for margin-based spacing between flex items. Cleaner and no edge-case issues.\n\n⚠️ Common Mistake: Applying flex properties to the wrong element. display: flex goes on the PARENT container, not the children.',
            codeExamples: [
              {
                title: '1. Flexbox basics — row and column',
                code: '/* Horizontal layout (row — default) */\n.nav {\n  display: flex;\n  flex-direction: row;          /* default */\n  justify-content: space-between; /* items spread out */\n  align-items: center;          /* vertically centered */\n  gap: 16px;\n  padding: 0 24px;\n}\n\n/* Vertical layout (column) */\n.sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n/* Center ANYTHING — the classic Flexbox trick */\n.centered-box {\n  display: flex;\n  justify-content: center;  /* horizontal center */\n  align-items: center;      /* vertical center */\n  min-height: 100vh;        /* full viewport height */\n}'
              },
              {
                title: '2. justify-content and align-items values',
                code: '/* justify-content options */\n.row { display: flex; }\n.flex-start      { justify-content: flex-start; }   /* default */\n.flex-end        { justify-content: flex-end; }\n.center          { justify-content: center; }\n.space-between   { justify-content: space-between; } /* gap at edges */\n.space-around    { justify-content: space-around; }  /* equal gaps */\n.space-evenly    { justify-content: space-evenly; }  /* truly equal */\n\n/* align-items options */\n.stretch         { align-items: stretch; }   /* default — full height */\n.align-center    { align-items: center; }    /* vertical center */\n.align-start     { align-items: flex-start; }\n.align-end       { align-items: flex-end; }'
              },
              {
                title: '3. flex-wrap, gap, and flex grow',
                code: '/* Cards that wrap to next row automatically */\n.card-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n  padding: 20px;\n}\n\n.card {\n  flex: 1 1 280px; /* grow | shrink | base-width */\n  /* Each card can grow, can shrink, starts at 280px */\n  max-width: 400px;\n  background: white;\n  border-radius: 12px;\n  padding: 24px;\n}\n\n/* Sidebar layout: sidebar fixed, main grows */\n.layout {\n  display: flex;\n  gap: 24px;\n}\n.sidebar { width: 260px; flex-shrink: 0; }  /* never shrink */\n.main    { flex: 1; }                        /* take all remaining space */'
              }
            ]
          },
          {
            id: 6,
            title: 'CSS Grid',
            duration: '40 min',
            notes: 'CSS Grid is the king of 2D layouts — rows AND columns simultaneously. Use it for the overall page structure, image galleries, dashboards, and any layout where both dimensions matter at once.\n\n📌 Key Points:\n• display: grid on the parent; children become grid items\n• grid-template-columns defines columns: e.g. 1fr 1fr 1fr (three equal columns)\n• fr unit = fraction of available space (like a flexible percentage)\n• gap sets space between rows and columns\n• grid-column: 1 / 3 makes an item span from column line 1 to 3\n• repeat(3, 1fr) = 1fr 1fr 1fr (shorthand for repetition)\n• auto-fill / auto-fit: responsive grids without media queries\n• minmax(min, max): each column is at least min, at most max\n\n🔑 Syntax:\n  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }\n\n💡 Tip: The holy grail of responsive grids: grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)) — no media queries needed!\n\n⚠️ Common Mistake: Confusing grid lines and grid tracks. Lines are the borders between columns/rows; tracks are the columns/rows themselves.',
            codeExamples: [
              {
                title: '1. Grid basics',
                code: '/* 3-column grid with fixed columns */\n.grid {\n  display: grid;\n  grid-template-columns: 200px 1fr 200px; /* fixed | flexible | fixed */\n  grid-template-rows: auto;\n  gap: 20px;\n}\n\n/* 3 equal columns */\n.equal-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr); /* same as 1fr 1fr 1fr */\n  gap: 24px;\n}\n\n/* 2 columns, first 30%, second fills rest */\n.sidebar-layout {\n  display: grid;\n  grid-template-columns: 30% 1fr;\n  gap: 32px;\n}'
              },
              {
                title: '2. Spanning and placing items',
                code: '.container {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n}\n\n/* Span across multiple columns or rows */\n.header {\n  grid-column: 1 / 5;   /* span all 4 columns (line 1 to line 5) */\n}\n.featured {\n  grid-column: 1 / 3;   /* span first 2 columns */\n  grid-row: 2 / 4;      /* span 2 rows */\n}\n.sidebar {\n  grid-column: 4;       /* last column */\n  grid-row: 2 / 4;      /* same rows as featured */\n}\n\n/* Named grid areas — most readable approach */\n.page {\n  display: grid;\n  grid-template-areas:\n    "header header header"\n    "sidebar main   main"\n    "footer footer footer";\n  grid-template-columns: 240px 1fr 1fr;\n}'
              },
              {
                title: '3. Responsive grid without media queries',
                code: '/* auto-fit + minmax = magic responsive grid!\n   Each card is min 280px, max 1fr.\n   Automatically fits as many as possible per row. */\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 24px;\n  padding: 24px;\n}\n\n/* auto-fill vs auto-fit:\n   auto-fill: creates empty columns if space allows\n   auto-fit: collapses empty tracks, items grow to fill */\n.fill  { grid-template-columns: repeat(auto-fill,  minmax(200px, 1fr)); }\n.fitit { grid-template-columns: repeat(auto-fit,   minmax(200px, 1fr)); }'
              }
            ]
          },
          {
            id: 7,
            title: 'Responsive Design & Media Queries',
            duration: '35 min',
            notes: 'More than 60% of web traffic comes from mobile. A responsive design looks great on all screen sizes — phone, tablet, desktop. Media queries let you apply different CSS based on screen width.\n\n📌 Key Points:\n• Mobile-first approach: design for small screens first, add complexity for larger ones\n• @media (min-width: Xpx) adds styles for screens AT LEAST X wide\n• Common breakpoints: 480px (small phones), 768px (tablets), 1024px (laptops), 1280px (desktop)\n• Relative units: em, rem, %, vw, vh scale with the viewport or user settings\n• Flexible images: img { max-width: 100%; height: auto; }\n• CSS variables make responsive adjustments cleaner\n• Container queries (new!) let elements respond to their container, not the viewport\n\n🔑 Syntax:\n  @media (min-width: 768px) {\n    .container { max-width: 1200px; }\n  }\n\n💡 Tip: Start mobile-first: write base styles for mobile, then override with min-width media queries for larger screens.\n\n⚠️ Common Mistake: Forgetting the viewport meta tag. Without it, mobile browsers zoom out and media queries don\'t work correctly.',
            codeExamples: [
              {
                title: '1. Media query basics',
                code: '/* Base styles (mobile first) */\n.container {\n  padding: 16px;\n  font-size: 0.9rem;\n}\n\n.nav {\n  display: flex;\n  flex-direction: column;  /* stack on mobile */\n  gap: 8px;\n}\n\n/* Tablet and up */\n@media (min-width: 768px) {\n  .container { padding: 24px; font-size: 1rem; }\n  .nav       { flex-direction: row; }\n}\n\n/* Desktop and up */\n@media (min-width: 1024px) {\n  .container { max-width: 1200px; margin: 0 auto; padding: 32px; }\n}\n\n/* Large desktop */\n@media (min-width: 1440px) {\n  .container { max-width: 1400px; }\n}'
              },
              {
                title: '2. Responsive typography and images',
                code: '/* Fluid font size — clamp(min, preferred, max) */\nh1 {\n  font-size: clamp(1.5rem, 4vw, 3rem);\n  /* min: 1.5rem, scales with viewport, max: 3rem */\n}\n\nbody {\n  font-size: clamp(14px, 2vw, 18px);\n}\n\n/* Responsive images */\nimg {\n  max-width: 100%;   /* never overflow container */\n  height: auto;      /* maintain aspect ratio */\n  display: block;\n}\n\n/* Responsive video iframe */\n.video-wrapper {\n  position: relative;\n  padding-bottom: 56.25%; /* 16:9 ratio */\n  height: 0;\n}\n.video-wrapper iframe {\n  position: absolute;\n  top: 0; left: 0;\n  width: 100%; height: 100%;\n}'
              },
              {
                title: '3. Responsive layout patterns',
                code: '/* Stack on mobile, side-by-side on desktop */\n.feature {\n  display: flex;\n  flex-direction: column;  /* mobile: stacked */\n  gap: 24px;\n}\n\n@media (min-width: 768px) {\n  .feature {\n    flex-direction: row;     /* desktop: side by side */\n    align-items: center;\n  }\n  .feature-text  { flex: 1; }\n  .feature-image { width: 45%; }\n}\n\n/* Mobile nav: hide on desktop, show hamburger */\n.mobile-nav  { display: block; }\n.desktop-nav { display: none;  }\n\n@media (min-width: 768px) {\n  .mobile-nav  { display: none;  }\n  .desktop-nav { display: flex;  }\n}'
              }
            ]
          }
        ]
      },
      {
        level: 'advanced',
        title: 'CSS Animations & Variables',
        lessons: [
          {
            id: 8,
            title: 'Transitions & Animations',
            duration: '45 min',
            notes: 'Motion and animation make interfaces feel alive and give users feedback. CSS transitions handle simple state changes; CSS animations handle complex, multi-step sequences — all without JavaScript.\n\n📌 Key Points:\n• transition: property duration timing delay\n• transition: all 0.3s ease — shorthand for all properties\n• Animatable properties: color, background, opacity, transform, border-radius, box-shadow\n• transform: translate, rotate, scale, skew — does NOT trigger layout reflow (very performant)\n• @keyframes defines animation steps\n• animation: name duration timing iteration fill-mode\n• animation-iteration-count: infinite for endless loops\n• will-change: transform hints the browser to optimize (use sparingly)\n\n🔑 Syntax:\n  .btn { transition: background 0.3s ease; }\n  .btn:hover { background: blue; }\n\n  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }\n  .el { animation: fadeIn 0.5s ease; }\n\n💡 Tip: Stick to animating transform and opacity — they run on the GPU and never cause janky layout repaints.\n\n⚠️ Common Mistake: Animating width or height causes layout reflow every frame — very slow. Use transform: scaleX() instead.',
            codeExamples: [
              {
                title: '1. CSS transitions',
                code: '/* Basic transition on hover */\n.card {\n  background: white;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n  transform: translateY(0);\n  transition: transform 0.3s ease, box-shadow 0.3s ease;\n}\n.card:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 12px 32px rgba(0,0,0,0.2);\n}\n\n/* Button with multiple transitions */\n.btn {\n  background: #6c63ff;\n  color: white;\n  padding: 12px 28px;\n  border-radius: 50px;\n  transition: background 0.3s, transform 0.2s, box-shadow 0.3s;\n}\n.btn:hover  { background: #5753d6; transform: translateY(-3px); }\n.btn:active { transform: translateY(0); }'
              },
              {
                title: '2. @keyframes animations',
                code: '/* Fade in from bottom */\n@keyframes fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n/* Spinning loader */\n@keyframes spin {\n  to { transform: rotate(360deg); }\n}\n\n/* Pulse glow */\n@keyframes pulse {\n  0%, 100% { box-shadow: 0 0 0 0   rgba(108,99,255,0.4); }\n  50%       { box-shadow: 0 0 0 15px rgba(108,99,255,0); }\n}\n\n/* Apply animations */\n.hero-title { animation: fadeInUp 0.8s ease both; }\n.spinner    { animation: spin    1s linear infinite; }\n.cta-btn    { animation: pulse   2s ease infinite; }'
              },
              {
                title: '3. Staggered animations and animation-delay',
                code: '/* Stagger list items entering one by one */\n@keyframes slideIn {\n  from { opacity: 0; transform: translateX(-20px); }\n  to   { opacity: 1; transform: translateX(0); }\n}\n\n.menu-item {\n  animation: slideIn 0.4s ease both;\n}\n\n/* Each item delayed slightly more than the previous */\n.menu-item:nth-child(1) { animation-delay: 0.0s; }\n.menu-item:nth-child(2) { animation-delay: 0.1s; }\n.menu-item:nth-child(3) { animation-delay: 0.2s; }\n.menu-item:nth-child(4) { animation-delay: 0.3s; }\n\n/* Floating animation for hero elements */\n@keyframes float {\n  0%, 100% { transform: translateY(0px); }\n  50%       { transform: translateY(-16px); }\n}\n.floating { animation: float 4s ease-in-out infinite; }'
              }
            ]
          },
          {
            id: 9,
            title: 'CSS Custom Properties & Modern CSS',
            duration: '40 min',
            notes: 'CSS Custom Properties (variables) are one of the most powerful modern CSS features. They let you define values in one place and reuse them everywhere — perfect for themes, dark mode, and consistent design systems.\n\n📌 Key Points:\n• Define variables in :root — available globally\n• Syntax: --variable-name: value; (always double dash)\n• Use with var(--variable-name) or var(--variable-name, fallback)\n• Variables can be redefined inside selectors — powerful for theming\n• calc() does math: width: calc(100% - 40px)\n• clamp(min, preferred, max) — value between min and max, scaling with preferred\n• CSS nesting (modern browsers) — write nested rules like SCSS\n• container queries — style based on parent width, not viewport\n\n🔑 Syntax:\n  :root { --primary: #6c63ff; }\n  .btn  { background: var(--primary); }\n\n💡 Tip: Naming variables by purpose (--color-primary) beats naming by value (--purple) — the purpose rarely changes, the color might.\n\n⚠️ Common Mistake: Trying to use CSS variables in media queries: @media (min-width: var(--bp)) — this does NOT work. Variables are for values, not selectors or media query values.',
            codeExamples: [
              {
                title: '1. CSS custom properties (variables)',
                code: ':root {\n  /* Colors */\n  --color-primary:   #6c63ff;\n  --color-secondary: #ff6584;\n  --color-text:      #1a1a2e;\n  --color-bg:        #ffffff;\n  --color-bg-card:   #f8f8ff;\n\n  /* Typography */\n  --font-body: "Inter", sans-serif;\n  --font-size-base: 1rem;\n  --line-height: 1.6;\n\n  /* Spacing */\n  --gap-sm: 8px;\n  --gap-md: 16px;\n  --gap-lg: 32px;\n\n  /* Shadows */\n  --shadow-md: 0 4px 20px rgba(0,0,0,0.1);\n}\n\n/* Use them everywhere */\nbody  { background: var(--color-bg); color: var(--color-text); font-family: var(--font-body); }\n.card { background: var(--color-bg-card); padding: var(--gap-md); box-shadow: var(--shadow-md); }'
              },
              {
                title: '2. Dark mode with CSS variables',
                code: ':root {\n  --bg-primary:   #ffffff;\n  --bg-card:      #f5f5f5;\n  --text-primary: #1a1a2e;\n  --text-muted:   #666;\n  --border:       rgba(0,0,0,0.1);\n}\n\n/* Dark theme — override the same variables */\n[data-theme="dark"] {\n  --bg-primary:   #0d0d1a;\n  --bg-card:      #1a1a2e;\n  --text-primary: #e0e0ff;\n  --text-muted:   #888;\n  --border:       rgba(255,255,255,0.1);\n}\n\n/* All elements automatically update! */\nbody  { background: var(--bg-primary); color: var(--text-primary); }\n.card { background: var(--bg-card); border: 1px solid var(--border); }'
              },
              {
                title: '3. calc(), clamp(), and modern functions',
                code: '/* calc — math in CSS */\n.sidebar {\n  width: calc(300px + 2rem);         /* fixed + relative */\n}\n.main {\n  width: calc(100% - 300px - 32px);  /* remaining space */\n  padding: calc(var(--gap-md) * 2);  /* use variables in calc */\n}\n\n/* clamp(min, preferred, max) */\nh1 {\n  font-size: clamp(1.5rem, 5vw, 3.5rem);  /* scales with screen */\n}\n.container {\n  width: clamp(320px, 90%, 1200px);        /* responsive container */\n  margin: 0 auto;\n}\n\n/* min() and max() */\n.card { width: min(100%, 400px); }  /* whichever is smaller */\n.hero { min-height: max(400px, 60vh); }  /* whichever is larger */'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'js',
    title: 'JavaScript',
    description: 'Make webpages interactive and dynamic. The only programming language that runs natively in browsers.',
    icon: '⚡',
    color: '#f7df1e',
    gradient: 'linear-gradient(135deg, #f7df1e, #e6a800)',
    lessonCount: 48,
    duration: '12 weeks',
    students: 24600,
    rating: 4.9,
    tags: ['DOM', 'Async', 'ES6+'],
    curriculum: [
      {
        level: 'beginner',
        title: 'JavaScript Basics',
        lessons: [
          {
            id: 1,
            title: 'Introduction to JavaScript',
            duration: '15 min',
            notes: 'JavaScript is what makes webpages alive — click a button and something happens; type in a search box and suggestions appear. JS is the only language that runs directly in every web browser.\n\n📌 Key Points:\n• JavaScript runs in the browser (client-side) and on servers (Node.js)\n• Add JS with <script src="app.js"></script> at the bottom of body\n• console.log() prints to the DevTools console — your best debug tool\n• Variables: let (reassignable), const (fixed), var (old — avoid)\n• Statements end with semicolons (optional but recommended)\n• JavaScript is case-sensitive: myVar ≠ myvar\n• Press F12 in any browser to open DevTools → Console\n\n🔑 Syntax:\n  console.log("Hello!");\n  let name = "Alice";\n  const PI = 3.14;\n\n💡 Tip: Open DevTools Console (F12) and type JavaScript directly to experiment in real time.\n\n⚠️ Common Mistake: Using var instead of let/const. var has function scope and hoisting quirks that cause confusing bugs — always use let or const.',
            codeExamples: [
              {
                title: '1. Your first JavaScript',
                code: '// Single-line comment\n/* Multi-line comment */\n\nconsole.log("Hello, World!");\nconsole.log(2 + 2);             // 4\nconsole.log("2" + 2);           // "22" (string concat!)\nconsole.log(typeof "hello");    // "string"\nconsole.log(typeof 42);         // "number"\nconsole.log(typeof true);       // "boolean"\nconsole.log(typeof undefined);  // "undefined"'
              },
              {
                title: '2. let, const, and template literals',
                code: '// const — cannot be reassigned\nconst PI   = 3.14159;\nconst name = "Alice";\n// PI = 3;  // TypeError!\n\n// let — can be reassigned\nlet score = 0;\nscore += 10;   // now 10\nscore = 100;   // now 100\n\n// Template literals — embed variables cleanly\nconst greeting = `Hello, ${name}! Score: ${score}`;\nconsole.log(greeting);  // Hello, Alice! Score: 100\n\n// Multi-line strings\nconst multiLine = `Line one\nLine two\nLine three`;\nconsole.log(multiLine);'
              },
              {
                title: '3. Data types',
                code: '// JS has one Number type (no int vs float)\nlet integer = 42;\nlet decimal = 3.14;\nlet str     = "hello";\nlet bool    = true;\nlet empty   = null;       // intentional nothing\nlet undef;                // undefined (no value)\n\nconsole.log(typeof integer); // "number"\nconsole.log(typeof str);     // "string"\nconsole.log(typeof bool);    // "boolean"\nconsole.log(typeof null);    // "object" (JS quirk!)\n\n// Concatenation vs addition\nconsole.log("Score: " + 100);    // "Score: 100"\nconsole.log(10 + 20);            // 30\nconsole.log(`Sum: ${10 + 20}`);  // "Sum: 30"'
              }
            ]
          },
          {
            id: 2,
            title: 'Operators & Control Flow',
            duration: '20 min',
            notes: 'JavaScript operators have one famous quirk: always use === for equality, not ==. The == operator does type coercion which produces surprising results. Control flow works the same as Java/C but with a few JS-only additions.\n\n📌 Key Points:\n• === (strict equality) checks type AND value — ALWAYS use this\n• == (loose equality) coerces types: "5" == 5 is true — AVOID\n• Logical: && (AND), || (OR), ! (NOT)\n• Nullish coalescing: a ?? b returns b only if a is null/undefined\n• Optional chaining: obj?.prop — returns undefined instead of throwing\n• Ternary: condition ? trueVal : falseVal\n• Falsy values: false, 0, "", null, undefined, NaN — everything else is truthy\n\n🔑 Syntax:\n  if (x > 0 && x < 10) { ... }\n  const val = input ?? "default";\n\n💡 Tip: Always use === — it prevents an entire class of hard-to-find bugs caused by type coercion.\n\n⚠️ Common Mistake: if (x = 5) always evaluates to 5 (truthy) — you wanted if (x === 5). Assignment in a condition is a sneaky bug.',
            codeExamples: [
              {
                title: '1. Strict vs loose equality',
                code: '// ALWAYS use ===\nconsole.log(5 === 5);          // true\nconsole.log("5" === 5);        // false (different types)\nconsole.log(null === undefined);// false\n\n// == (avoid!) — type coercion surprises\nconsole.log("5"  == 5);   // true  (coerced)\nconsole.log(0    == false);// true  (confusing!)\nconsole.log(""   == false);// true  (confusing!)\nconsole.log(null == undefined); // true (the one useful case)\n\n// !== for not-equal\nconsole.log(5 !== 3);      // true\nconsole.log("hi" !== "HI");// true (case sensitive)'
              },
              {
                title: '2. if / else if / else',
                code: 'const score = 85;\n\nif (score >= 90) {\n  console.log("A");\n} else if (score >= 80) {\n  console.log("B");   // this runs\n} else if (score >= 70) {\n  console.log("C");\n} else {\n  console.log("F");\n}\n\n// Ternary\nconst pass = score >= 50 ? "Pass" : "Fail";\nconsole.log(pass);  // Pass\n\n// Nullish coalescing + optional chaining\nconst user = null;\nconst name = user?.profile?.name ?? "Guest";\nconsole.log(name);  // "Guest"'
              },
              {
                title: '3. Logical operators and switch',
                code: '// && returns first falsy OR last value\nconsole.log(true  && "hello"); // "hello"\nconsole.log(false && "hello"); // false\nconsole.log(null  && "hello"); // null\n\n// || returns first truthy value\nconsole.log(null    || "default"); // "default"\nconsole.log("Alice" || "default"); // "Alice"\nconsole.log(0       || 42);        // 42 (0 is falsy)\n\n// switch — cleaner than many else-if\nconst day = "Wednesday";\nswitch (day) {\n  case "Monday":    console.log("Start of week"); break;\n  case "Wednesday": console.log("Midweek!");      break;  // runs\n  case "Friday":    console.log("End of week");   break;\n  default:          console.log("Other day");\n}'
              }
            ]
          },
          {
            id: 3,
            title: 'Loops',
            duration: '25 min',
            notes: 'JavaScript has several loop types for different situations. for...of is the cleanest way to loop arrays; forEach is great for simple callbacks; while is best when you do not know the count in advance.\n\n📌 Key Points:\n• for (let i = 0; i < n; i++) — classic, use when you need the index\n• while (condition) — repeats until condition is false\n• do...while — always runs at least once, checks condition after\n• for...of — loops over iterable values (arrays, strings) — preferred\n• for...in — loops over object KEYS (not arrays!)\n• array.forEach(item => ...) — functional style, no break/continue\n• break — exit loop; continue — skip current iteration\n\n🔑 Syntax:\n  for (const item of array) { }\n  array.forEach((item, i) => { });\n  while (condition) { }\n\n💡 Tip: Use for...of for arrays — it is simpler than tracking an index and works on any iterable.\n\n⚠️ Common Mistake: for...in on an array gives string indexes like "0","1","2" — not the values. Use for...of instead.',
            codeExamples: [
              {
                title: '1. for loop',
                code: '// Count up\nfor (let i = 1; i <= 5; i++) {\n  console.log(i);  // 1 2 3 4 5\n}\n\n// Count down\nfor (let i = 5; i >= 1; i--) {\n  console.log(i);  // 5 4 3 2 1\n}\n\n// Sum 1 to 100\nlet sum = 0;\nfor (let i = 1; i <= 100; i++) sum += i;\nconsole.log("Sum:", sum);  // 5050\n\n// Loop array by index\nconst fruits = ["Apple", "Banana", "Cherry"];\nfor (let i = 0; i < fruits.length; i++) {\n  console.log(`${i}: ${fruits[i]}`);\n}'
              },
              {
                title: '2. while and do...while',
                code: '// while — condition checked BEFORE each iteration\nlet n = 1;\nwhile (n <= 64) {\n  console.log(n);\n  n *= 2;\n}\n// 1 2 4 8 16 32 64\n\n// do...while — body runs AT LEAST ONCE\nlet attempts = 0;\ndo {\n  console.log("Attempt", ++attempts);\n} while (attempts < 3);\n// Attempt 1, Attempt 2, Attempt 3\n\n// Typical use: input validation\nlet input;\ndo {\n  input = prompt("Enter a number 1-10:"); // browser only\n} while (input < 1 || input > 10);'
              },
              {
                title: '3. for...of and forEach',
                code: 'const nums = [1,2,3,4,5,6,7,8,9,10];\n\n// for...of — cleanest for arrays\nfor (const num of nums) {\n  if (num % 2 !== 0) continue;  // skip odd\n  if (num > 8)       break;     // stop at 8\n  console.log(num);              // 2 4 6 8\n}\n\n// forEach — functional style (no break allowed)\nconst fruits = ["Apple","Banana","Cherry"];\nfruits.forEach((fruit, index) => {\n  console.log(`${index + 1}. ${fruit}`);\n});\n\n// for...in — object keys only\nconst person = { name: "Alice", age: 25 };\nfor (const key in person) {\n  console.log(`${key}: ${person[key]}`);\n}'
              }
            ]
          },
          {
            id: 4,
            title: 'Functions',
            duration: '30 min',
            notes: 'JavaScript has three ways to write functions. Arrow functions are shorter and do not have their own this — perfect for callbacks. Function declarations are hoisted — you can call them before they are defined in the file.\n\n📌 Key Points:\n• Function declaration: function name() {} — hoisted\n• Function expression: const fn = function() {} — not hoisted\n• Arrow function: const fn = () => {} — no own this, shortest syntax\n• One param, one-line: const double = n => n * 2 (no parens, no return)\n• Default parameters: function greet(name = "World") {}\n• Rest: function sum(...nums) {} — collects extra args into array\n• Functions are first-class — pass them as arguments, store in variables\n\n🔑 Syntax:\n  const add    = (a, b) => a + b;\n  const square = n => n * n;\n  const hello  = () => "Hello!";\n\n💡 Tip: Use arrow functions for callbacks (map, filter, addEventListener). Use function declarations for top-level named functions.\n\n⚠️ Common Mistake: Arrow functions have no own this — do not use them as object methods if you need this to refer to the object.',
            codeExamples: [
              {
                title: '1. Three ways to define functions',
                code: '// 1. Function declaration (hoisted)\nfunction add(a, b) { return a + b; }\nconsole.log(add(3, 4));  // 7\n\n// 2. Function expression\nconst multiply = function(a, b) { return a * b; };\nconsole.log(multiply(3, 4));  // 12\n\n// 3. Arrow function — shorter\nconst divide  = (a, b) => a / b;\nconst square  = n => n * n;      // one param: no ()\nconst sayHi   = () => "Hello!"; // no params: keep ()\n\nconsole.log(divide(10, 2)); // 5\nconsole.log(square(5));     // 25\nconsole.log(sayHi());       // Hello!'
              },
              {
                title: '2. Default params and rest',
                code: 'function greet(name = "World", greeting = "Hello") {\n  return `${greeting}, ${name}!`;\n}\nconsole.log(greet());                // Hello, World!\nconsole.log(greet("Alice"));         // Hello, Alice!\nconsole.log(greet("Bob", "Hey"));    // Hey, Bob!\n\n// Rest parameter\nfunction sum(...numbers) {\n  return numbers.reduce((acc, n) => acc + n, 0);\n}\nconsole.log(sum(1, 2, 3));           // 6\nconsole.log(sum(10, 20, 30, 40));    // 100\n\n// Spread as arguments\nconst nums = [3, 1, 4, 1, 5, 9];\nconsole.log(Math.max(...nums));      // 9'
              },
              {
                title: '3. Higher-order functions',
                code: 'const nums = [1, 2, 3, 4, 5];\n\n// map — transform each element\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled);  // [2, 4, 6, 8, 10]\n\n// filter — keep matching elements\nconst evens = nums.filter(n => n % 2 === 0);\nconsole.log(evens);  // [2, 4]\n\n// reduce — combine to single value\nconst total = nums.reduce((sum, n) => sum + n, 0);\nconsole.log(total);  // 15\n\n// Chain all three\nconst result = nums\n  .filter(n => n % 2 === 0)\n  .map(n => n ** 2)\n  .reduce((s, n) => s + n, 0);\nconsole.log(result);  // 2² + 4² = 4 + 16 = 20'
              }
            ]
          },
          {
            id: 5,
            title: 'Arrays & Objects',
            duration: '35 min',
            notes: 'Arrays and objects are the core data structures of JavaScript. Modern JS gives you destructuring and spread to work with them elegantly. map, filter, and reduce are must-know tools for any JS developer.\n\n📌 Key Points:\n• Arrays: ordered, indexed from 0, any types allowed\n• push/pop (end), shift/unshift (start), splice (anywhere), slice (copy)\n• map/filter/reduce return new arrays — never mutate the original\n• Objects: key-value pairs, keys are always strings (or Symbols)\n• Destructuring: const { a } = obj; or const [x] = arr;\n• Spread ...: copy/combine arrays and objects\n• Object.keys(), Object.values(), Object.entries() for iteration\n\n🔑 Syntax:\n  const [first, ...rest] = array;\n  const { name, age = 0 } = person;\n  const merged = { ...obj1, ...obj2 };\n\n💡 Tip: map/filter/reduce do not mutate the original array — they always return a new one. This is why they are safe and composable.\n\n⚠️ Common Mistake: const arr = [] prevents reassigning arr but not modifying its contents. arr.push(1) still works with const.',
            codeExamples: [
              {
                title: '1. Array methods',
                code: 'const fruits = ["Apple", "Banana", "Cherry"];\n\nfruits.push("Date");         // add to end\nfruits.unshift("Avocado");   // add to start\nconst last  = fruits.pop();  // remove and return last\nconst first2 = fruits.shift();// remove and return first\n\nconsole.log(fruits.includes("Banana")); // true\nconsole.log(fruits.indexOf("Cherry"));  // 1 (or -1)\n\nconst top2 = fruits.slice(0, 2);  // first 2 (non-destructive)\n\n// find and findIndex\nconst found = fruits.find(f => f.startsWith("B"));\nconsole.log(found);  // "Banana"\n\nconsole.log(fruits.join(", ")); // "Apple, Banana, Cherry"'
              },
              {
                title: '2. map, filter, reduce',
                code: 'const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];\n\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled);  // [2,4,6,8,10,12,14,16,18,20]\n\nconst evens = nums.filter(n => n % 2 === 0);\nconsole.log(evens);  // [2,4,6,8,10]\n\nconst sum = nums.reduce((acc, n) => acc + n, 0);\nconsole.log(sum);  // 55\n\n// Chain: even squares summed\nconst result = nums\n  .filter(n => n % 2 === 0)\n  .map(n => n ** 2)\n  .reduce((s, n) => s + n, 0);\nconsole.log(result);  // 4+16+36+64+100 = 220'
              },
              {
                title: '3. Objects, destructuring, and spread',
                code: 'const person = {\n  name: "Alice",\n  age: 25,\n  address: { city: "London" }\n};\n\n// Access\nconsole.log(person.name);           // Alice\nconsole.log(person?.phone ?? "N/A");// N/A (safe)\n\n// Destructuring\nconst { name, age, address: { city } } = person;\nconsole.log(`${name}, ${age}, ${city}`);\n\n// Spread — copy and extend (original unchanged)\nconst updated = { ...person, age: 26, email: "a@b.com" };\nconsole.log(updated.age);   // 26\nconsole.log(person.age);    // 25 (unchanged)\n\n// Iterate\nObject.entries(person).forEach(([k, v]) =>\n  console.log(`${k}: ${v}`)\n);'
              }
            ]
          }
        ]
      },
      {
        level: 'intermediate',
        title: 'DOM & Events',
        lessons: [
          {
            id: 6,
            title: 'DOM Manipulation',
            duration: '40 min',
            notes: 'The DOM is the browser\'s live tree of your HTML. JavaScript can read and modify any part of it — change text, add elements, remove things, update styles — all without reloading the page.\n\n📌 Key Points:\n• document.querySelector("#id") — select first match by CSS selector\n• document.querySelectorAll(".class") — select all matches (NodeList)\n• element.textContent — read/write plain text (safe)\n• element.innerHTML — read/write HTML (risky with user input — XSS)\n• element.style.property — set inline style\n• element.classList.add/remove/toggle/contains\n• document.createElement() — create a new element\n• parent.appendChild(child) or parent.append(child) — insert into DOM\n• element.remove() — remove element from DOM\n\n🔑 Syntax:\n  const el = document.querySelector(".card");\n  el.textContent = "Hello";\n  el.classList.toggle("active");\n\n💡 Tip: classList.toggle("class") adds the class if missing, removes if present — perfect for show/hide and dark mode.\n\n⚠️ Common Mistake: Inserting user input with innerHTML creates XSS vulnerabilities. Always use textContent for user-provided plain text.',
            codeExamples: [
              {
                title: '1. Selecting elements',
                code: '// By CSS selector (returns first match or null)\nconst title  = document.querySelector("h1");\nconst btn    = document.querySelector(".btn-primary");\nconst input  = document.querySelector("input[type=email]");\n\n// All matches (NodeList — loop with forEach)\nconst cards  = document.querySelectorAll(".card");\nconst links  = document.querySelectorAll("nav a");\n\nconsole.log(title.textContent);  // heading text\nconsole.log(input.value);        // input field value\n\n// Loop all selected elements\ncards.forEach((card, i) => {\n  console.log(i, card.querySelector("h3")?.textContent);\n});'
              },
              {
                title: '2. Changing content, styles, and classes',
                code: 'const box = document.querySelector(".box");\n\n// Text content (safe)\nbox.textContent = "New text";\n\n// HTML content (use only with trusted content)\nbox.innerHTML = "<strong>Bold</strong> text";\n\n// Inline styles\nbox.style.backgroundColor = "#6c63ff";\nbox.style.padding         = "20px";\nbox.style.borderRadius    = "12px";\n\n// classList — preferred for toggling\nbox.classList.add("visible");\nbox.classList.remove("hidden");\nbox.classList.toggle("dark-mode");\nconsole.log(box.classList.contains("visible")); // true\n\n// Attributes\nconst link = document.querySelector("a");\nlink.setAttribute("href", "https://example.com");\nconsole.log(link.getAttribute("href"));'
              },
              {
                title: '3. Creating and removing elements',
                code: '// Create\nconst li = document.createElement("li");\nli.textContent = "New item";\nli.classList.add("item");\n\n// Insert\nconst ul = document.querySelector("ul");\nul.appendChild(li);   // at end\nul.prepend(li);        // at start\n\n// Remove\nconst old = document.querySelector(".old");\nold?.remove();\n\n// Build UI dynamically\nfunction createCard({ title, desc }) {\n  const card = document.createElement("article");\n  card.className = "card";\n  card.innerHTML = `\n    <h3>${title}</h3>\n    <p>${desc}</p>\n  `;\n  return card;\n}\n\nconst grid = document.querySelector(".grid");\ngrid.append(createCard({ title: "Hello", desc: "World" }));'
              }
            ]
          },
          {
            id: 7,
            title: 'Events',
            duration: '35 min',
            notes: 'Events are how your code reacts to user actions — clicks, typing, scrolling. Instead of checking every frame, you attach a listener that fires exactly when the action happens.\n\n📌 Key Points:\n• addEventListener("event", callback) — the modern, clean way\n• The event object (e) holds: e.target, e.key, e.preventDefault(), e.stopPropagation()\n• Common events: click, input, change, submit, keydown, scroll, mouseover\n• e.preventDefault() — stop default browser action (form reload, link follow)\n• Event delegation: one listener on a parent handles all children — efficient and works for dynamic elements\n• DOMContentLoaded — fires when HTML parsed; load — fires when all assets load\n\n🔑 Syntax:\n  btn.addEventListener("click", (e) => {\n    e.preventDefault();\n    console.log(e.target);\n  });\n\n💡 Tip: Event delegation is the secret to efficient event handling — one parent listener beats 100 child listeners.\n\n⚠️ Common Mistake: Not calling e.preventDefault() on form submit — the page reloads and all JS state is lost.',
            codeExamples: [
              {
                title: '1. Common events',
                code: 'const btn   = document.querySelector("#myBtn");\nconst input = document.querySelector("#myInput");\n\n// Click\nbtn.addEventListener("click", (e) => {\n  console.log("Clicked!", e.target.textContent);\n  btn.classList.toggle("active");\n});\n\n// Input — fires on every keystroke\ninput.addEventListener("input", (e) => {\n  console.log("Typing:", e.target.value);\n});\n\n// Keyboard\ndocument.addEventListener("keydown", (e) => {\n  console.log("Key:", e.key);\n  if (e.key === "Escape") closeSidebar();\n  if (e.ctrlKey && e.key === "s") {\n    e.preventDefault(); // block browser save\n    saveDocument();\n  }\n});\n\n// Hover\nbtn.addEventListener("mouseenter", () => btn.style.opacity = "0.8");\nbtn.addEventListener("mouseleave", () => btn.style.opacity = "1");'
              },
              {
                title: '2. Form events and preventDefault',
                code: 'const form = document.querySelector("#loginForm");\n\nform.addEventListener("submit", (e) => {\n  e.preventDefault();  // stop page reload!\n\n  const email = form.querySelector("[name=email]").value.trim();\n  const pass  = form.querySelector("[name=password]").value;\n  const errEl = form.querySelector(".error");\n\n  errEl.hidden = true;\n\n  if (!email || !pass) {\n    errEl.textContent = "All fields required";\n    errEl.hidden = false;\n    return;\n  }\n  if (!email.includes("@")) {\n    errEl.textContent = "Invalid email";\n    errEl.hidden = false;\n    return;\n  }\n\n  // Validation passed — call API\n  login({ email, pass });\n});'
              },
              {
                title: '3. Event delegation',
                code: 'const list = document.querySelector("#todo-list");\n\n// ONE listener handles ALL items — including ones added later!\nlist.addEventListener("click", (e) => {\n  const deleteBtn = e.target.closest(".delete-btn");\n  const item      = e.target.closest(".todo-item");\n\n  if (deleteBtn && item) {\n    item.remove();\n    return;\n  }\n  if (item) {\n    item.classList.toggle("done");\n  }\n});\n\n// Adding items dynamically — the listener still works\nconst addBtn = document.querySelector("#addBtn");\naddBtn.addEventListener("click", () => {\n  const text = document.querySelector("#newTodo").value.trim();\n  if (!text) return;\n  const li = document.createElement("li");\n  li.className = "todo-item";\n  li.innerHTML = `<span>${text}</span><button class="delete-btn">x</button>`;\n  list.append(li);\n});'
              }
            ]
          },
          {
            id: 8,
            title: 'Async JavaScript & Fetch',
            duration: '50 min',
            notes: 'Asynchronous code allows your page to load data in the background without freezing. Fetch is the built-in browser API for making HTTP requests. async/await makes async code look and read like regular synchronous code.\n\n📌 Key Points:\n• Promise — future value: pending → fulfilled or rejected\n• .then(success).catch(error).finally(always)\n• async function always returns a Promise\n• await pauses the function until the Promise resolves\n• fetch(url) returns a Promise resolving to a Response\n• response.json() parses body as JSON (also returns a Promise)\n• Always handle errors with try/catch when using async/await\n• HTTP methods: GET (read), POST (create), PUT (update), DELETE (remove)\n\n🔑 Syntax:\n  async function getData(url) {\n    try {\n      const res  = await fetch(url);\n      const data = await res.json();\n      return data;\n    } catch(err) { console.error(err); }\n  }\n\n💡 Tip: Show a loading spinner before the await, hide it in finally — users always see feedback.\n\n⚠️ Common Mistake: Forgetting await before fetch() or response.json() — you get a Promise object, not the data.',
            codeExamples: [
              {
                title: '1. Promises',
                code: '// fetch returns a Promise\nfetch("https://jsonplaceholder.typicode.com/todos/1")\n  .then(response => {\n    if (!response.ok) throw new Error("HTTP " + response.status);\n    return response.json();   // parse body (another Promise)\n  })\n  .then(data => {\n    console.log("Title:", data.title);\n    console.log("Done:",  data.completed);\n  })\n  .catch(err => {\n    console.error("Failed:", err.message);\n  })\n  .finally(() => {\n    console.log("Request complete");\n  });'
              },
              {
                title: '2. async / await',
                code: 'async function getUser(id) {\n  try {\n    const response = await fetch(\n      `https://jsonplaceholder.typicode.com/users/${id}`\n    );\n\n    if (!response.ok) {\n      throw new Error(`HTTP ${response.status}`);\n    }\n\n    const user = await response.json();\n    console.log(`Name: ${user.name}`);\n    console.log(`Email: ${user.email}`);\n    return user;\n\n  } catch (err) {\n    console.error("Error:", err.message);\n  }\n}\n\ngetUser(1);'
              },
              {
                title: '3. POST request with loading state',
                code: 'async function createPost(title, body) {\n  const loader = document.querySelector("#loader");\n  loader.style.display = "block";\n\n  try {\n    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {\n      method: "POST",\n      headers: { "Content-Type": "application/json" },\n      body: JSON.stringify({ title, body, userId: 1 })\n    });\n\n    const post = await res.json();\n    console.log("Created:", post);  // { id: 101, title, body }\n\n    // Update UI\n    document.querySelector("#result").textContent =\n      `Created post #${post.id}`;\n    return post;\n\n  } catch (err) {\n    console.error("Failed:", err);\n  } finally {\n    loader.style.display = "none"; // always hide loader\n  }\n}\n\ncreatePost("My Title", "Post content here");'
              }
            ]
          }
        ]
      },
      {
        level: 'advanced',
        title: 'Advanced JavaScript',
        lessons: [
          {
            id: 9,
            title: 'Closures & Prototypes',
            duration: '50 min',
            notes: 'Closures and prototypes are the two most important underlying mechanisms in JavaScript. Mastering them separates people who use JS from engineers who understand it.\n\n📌 Key Points:\n• Closure: a function that remembers the scope it was created in, even after that scope ends\n• Every function in JS forms a closure over its outer variables\n• Uses: private state, factory functions, memoization, module pattern\n• Prototype chain: every object has a hidden link to another object (its prototype)\n• When a property is not found on an object, JS walks up the prototype chain\n• class syntax is syntactic sugar over prototype-based inheritance\n• Object.create(proto) creates an object inheriting from proto\n\n🔑 Syntax:\n  function counter() { let n=0; return { inc: ()=>++n, val: ()=>n }; }\n  class Dog extends Animal { speak() { return "Woof!"; } }\n\n💡 Tip: The module pattern uses closures to create private state — expose only what needs to be public.\n\n⚠️ Common Mistake: Closures in loops with var — all share the same i. Use let (block-scoped per iteration) to fix.',
            codeExamples: [
              {
                title: '1. Closure for private state',
                code: 'function makeCounter(start = 0) {\n  let count = start;  // private — not accessible from outside\n\n  return {\n    increment: () => ++count,\n    decrement: () => --count,\n    reset:     () => { count = start; },\n    value:     () => count\n  };\n}\n\nconst c = makeCounter(10);\nconsole.log(c.increment()); // 11\nconsole.log(c.increment()); // 12\nconsole.log(c.decrement()); // 11\nconsole.log(c.value());     // 11\n// console.log(c.count);   // undefined — truly private!'
              },
              {
                title: '2. Memoization (caching with closures)',
                code: 'function memoize(fn) {\n  const cache = new Map(); // private cache\n\n  return function(...args) {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) {\n      console.log("From cache!");\n      return cache.get(key);\n    }\n    const result = fn(...args);\n    cache.set(key, result);\n    return result;\n  };\n}\n\nconst expensiveCalc = memoize((n) => {\n  console.log("Computing...");\n  return n * n;\n});\n\nconsole.log(expensiveCalc(5));  // Computing... 25\nconsole.log(expensiveCalc(5));  // From cache! 25\nconsole.log(expensiveCalc(6));  // Computing... 36'
              },
              {
                title: '3. Class inheritance (prototype sugar)',
                code: 'class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return `${this.name} makes a sound.`; }\n  toString() { return `Animal(${this.name})`; }\n}\n\nclass Dog extends Animal {\n  constructor(name, breed) {\n    super(name);   // call parent constructor\n    this.breed = breed;\n  }\n  speak() { return `${this.name} says: Woof!`; }\n  fetch() { return `${this.name} fetches!`; }\n}\n\nconst d = new Dog("Rex", "Labrador");\nconsole.log(d.speak());            // Rex says: Woof!\nconsole.log(d instanceof Dog);     // true\nconsole.log(d instanceof Animal);  // true (chain)\nconsole.log(Object.getPrototypeOf(Dog) === Animal); // true'
              }
            ]
          },
          {
            id: 10,
            title: 'ES6+ Modern Features',
            duration: '45 min',
            notes: 'ES6 (2015) and later additions completely transformed JavaScript. These features are standard in all modern frameworks and are used in every professional JS codebase.\n\n📌 Key Points:\n• Destructuring — unpack arrays and objects into variables in one line\n• Spread ... — expand arrays/objects; copy, combine, or pass as args\n• Optional chaining ?. — safe property access without null checks\n• Nullish coalescing ?? — fallback only for null/undefined (not 0 or "")\n• Promise.all([]) — run multiple async tasks in parallel\n• ES Modules: export / import — native module system\n• WeakMap / WeakSet — maps/sets that don\'t prevent garbage collection\n• Symbol — unique identifiers for object keys\n\n🔑 Syntax:\n  const { a, ...rest } = obj;\n  const arr2 = [...arr1, newItem];\n  const val  = data?.user?.name ?? "Guest";\n  await Promise.all([fetch(url1), fetch(url2)]);\n\n💡 Tip: Promise.all runs requests in parallel — much faster than awaiting each sequentially when requests are independent.\n\n⚠️ Common Mistake: Using 0 ?? "default" — 0 is NOT null/undefined, so ?? returns 0. Use || if you want to replace all falsy values.',
            codeExamples: [
              {
                title: '1. Destructuring and spread',
                code: '// Array destructuring\nconst [a, b, ...rest] = [1, 2, 3, 4, 5];\nconsole.log(a, b, rest);  // 1  2  [3,4,5]\n\n// Object destructuring with rename + default\nconst { name, age = 0, city: location = "Unknown" } =\n  { name: "Alice", city: "London" };\nconsole.log(name, age, location); // Alice  0  London\n\n// Nested object destructuring\nconst { address: { country } } = { address: { country: "UK" } };\nconsole.log(country);  // UK\n\n// Spread — combine arrays\nconst arr1 = [1, 2, 3];\nconst arr2 = [...arr1, 4, 5];   // [1,2,3,4,5]\n\n// Spread — copy and extend object\nconst base    = { a: 1, b: 2 };\nconst updated = { ...base, b: 99, c: 3 };\nconsole.log(updated);  // {a:1, b:99, c:3}'
              },
              {
                title: '2. Optional chaining and nullish coalescing',
                code: 'const user = {\n  name: "Alice",\n  address: { city: "London" }\n  // phone is missing\n};\n\n// Without ?. — crashes if address is null\n// const city = user.address.city;\n\n// With ?. — safe\nconst city  = user?.address?.city;    // "London"\nconst phone = user?.phone?.number;    // undefined (no error!)\nconst upper = user?.name?.toUpperCase(); // "ALICE"\n\n// ?? fallback — only for null/undefined\nconst display = user?.address?.city ?? "Unknown";\nconst count   = null ?? 0;            // 0\nconst zero    = 0    ?? 42;           // 0 (0 is not null!)\nconst empty   = ""   ?? "default";    // "" (not null!)\n\nconsole.log(display, count, zero, empty);'
              },
              {
                title: '3. Promise.all and ES Modules',
                code: '// Parallel fetches — all start at the same time\nasync function loadDashboard() {\n  const [user, posts, stats] = await Promise.all([\n    fetch("/api/user").then(r => r.json()),\n    fetch("/api/posts").then(r => r.json()),\n    fetch("/api/stats").then(r => r.json())\n  ]);\n  // All three loaded in parallel!\n  console.log(user, posts, stats);\n}\n\n// ES Modules syntax\n// --- math.js ---\nexport const add  = (a, b) => a + b;\nexport const mul  = (a, b) => a * b;\nexport default function greet(n) { return `Hi ${n}`; }\n\n// --- main.js ---\n// import greet, { add, mul } from "./math.js";\n// console.log(add(3, 4));       // 7\n// console.log(greet("Alice"));  // Hi Alice'
              }
            ]
          }
        ]
      }
    ]
  }
];

module.exports = courses;
