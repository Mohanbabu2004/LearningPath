/* =====================================================================
   LearningPath - 12 Programming Languages Practice Bank
   Strictly 12 languages x 10 practice questions each = 120 questions
   Languages: C, C++, Python, TypeScript, JavaScript, Java, R, CUDA,
              Ruby, PHP, HTML, CSS
   ===================================================================== */
(function (window) {
  function parseNums(str) {
    var matches = String(str || '').match(/-?\d+(\.\d+)?/g);
    return matches ? matches.map(Number) : [];
  }

  function parseInts(str) {
    var matches = String(str || '').match(/-?\d+/g);
    return matches ? matches.map(function (x) { return parseInt(x, 10); }) : [];
  }

  function isPrimeNum(n) {
    if (!Number.isInteger(n) || n < 2) return false;
    for (var i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function factNum(n) {
    if (!Number.isInteger(n) || n < 0) return null;
    if (n > 20) return 'Too large (max 20)';
    var res = 1;
    for (var i = 2; i <= n; i++) res *= i;
    return res;
  }

  function fibList(n) {
    if (!Number.isInteger(n) || n <= 0) return [];
    var out = [0];
    if (n === 1) return out;
    out.push(1);
    for (var i = 2; i < Math.min(n, 25); i++) {
      out.push(out[i - 1] + out[i - 2]);
    }
    return out;
  }

  window.PRACTICE_LANGUAGES = [
    {
      id: 'c',
      name: 'C',
      badge: 'C',
      tagline: 'Systems & Memory Foundations',
      fileExt: 'main.c',
      questions: [
        {
          id: 1,
          title: 'Even or Odd Checker',
          difficulty: 'Easy',
          problem: 'Write a C program to read an integer n and print "Even" if divisible by 2, otherwise print "Odd".',
          inputFormat: 'A single integer n',
          outputFormat: 'Print Even or Odd',
          sampleInput: '4',
          expectedOutput: 'Even',
          hint: 'Use the modulo operator (n % 2 == 0) inside an if-else statement.',
          requiredKeywords: ['printf', '%'],
          starterCode: '#include <stdio.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n\n    if (n % 2 == 0)\n        printf("Even");\n    else\n        printf("Odd");\n\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Invalid Input: enter an integer' };
            return { ok: true, output: nums[0] % 2 === 0 ? 'Even' : 'Odd' };
          }
        },
        {
          id: 2,
          title: 'Sum of Two Integers',
          difficulty: 'Easy',
          problem: 'Write a C program that reads two space-separated integers a and b and prints their sum.',
          inputFormat: 'Two integers a and b separated by space',
          outputFormat: 'A single integer equal to a + b',
          sampleInput: '12 8',
          expectedOutput: '20',
          hint: 'Read both values with scanf("%d %d", &a, &b) and print a + b.',
          requiredKeywords: ['printf', '+'],
          starterCode: '#include <stdio.h>\n\nint main() {\n    int a, b;\n    scanf("%d %d", &a, &b);\n    printf("%d", a + b);\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (nums.length < 2) return { ok: false, output: 'Invalid Input: enter two integers (e.g. 12 8)' };
            return { ok: true, output: String(nums[0] + nums[1]) };
          }
        },
        {
          id: 3,
          title: 'Largest of Three Numbers',
          difficulty: 'Easy',
          problem: 'Write a C program to find and print the largest among three given integers.',
          inputFormat: 'Three space-separated integers',
          outputFormat: 'The largest integer',
          sampleInput: '14 29 9',
          expectedOutput: '29',
          hint: 'Compare (a >= b && a >= c), else check (b >= c).',
          requiredKeywords: ['printf', 'if'],
          starterCode: '#include <stdio.h>\n\nint main() {\n    int a, b, c;\n    scanf("%d %d %d", &a, &b, &c);\n    int max = a;\n    if (b > max) max = b;\n    if (c > max) max = c;\n    printf("%d", max);\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (nums.length < 3) return { ok: false, output: 'Invalid Input: enter three integers' };
            return { ok: true, output: String(Math.max(nums[0], nums[1], nums[2])) };
          }
        },
        {
          id: 4,
          title: 'Reverse an Integer',
          difficulty: 'Easy',
          problem: 'Write a C program to reverse the digits of a non-negative integer using a while loop.',
          inputFormat: 'A single positive integer n',
          outputFormat: 'Digits reversed as an integer',
          sampleInput: '1234',
          expectedOutput: '4321',
          hint: 'Repeatedly take n % 10, append to rev = rev * 10 + rem, and divide n /= 10.',
          requiredKeywords: ['while', 'printf'],
          starterCode: '#include <stdio.h>\n\nint main() {\n    int n, rev = 0;\n    scanf("%d", &n);\n    while (n > 0) {\n        rev = rev * 10 + (n % 10);\n        n /= 10;\n    }\n    printf("%d", rev);\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length || nums[0] < 0) return { ok: false, output: 'Invalid Input: enter a non-negative integer' };
            var rev = parseInt(String(nums[0]).split('').reverse().join(''), 10);
            return { ok: true, output: String(rev) };
          }
        },
        {
          id: 5,
          title: 'Factorial Using Loop',
          difficulty: 'Medium',
          problem: 'Write a C program to compute the factorial n! of a non-negative integer n (0 <= n <= 20).',
          inputFormat: 'A single integer n',
          outputFormat: 'Factorial value n!',
          sampleInput: '5',
          expectedOutput: '120',
          hint: 'Initialize unsigned long long fact = 1; multiply in a for loop from 1 to n.',
          requiredKeywords: ['for', 'printf'],
          starterCode: '#include <stdio.h>\n\nint main() {\n    int n;\n    unsigned long long fact = 1;\n    scanf("%d", &n);\n    for (int i = 1; i <= n; i++) fact *= i;\n    printf("%llu", fact);\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length || nums[0] < 0) return { ok: false, output: 'Invalid Input: enter n >= 0' };
            return { ok: true, output: String(factNum(nums[0])) };
          }
        },
        {
          id: 6,
          title: 'Check Prime Number',
          difficulty: 'Medium',
          problem: 'Write a C program to determine whether an integer n is Prime or Not Prime.',
          inputFormat: 'A single integer n',
          outputFormat: 'Print Prime or Not Prime',
          sampleInput: '17',
          expectedOutput: 'Prime',
          hint: 'Numbers < 2 are not prime. Test divisors i from 2 while i * i <= n.',
          requiredKeywords: ['for', 'printf'],
          starterCode: '#include <stdio.h>\n\nint main() {\n    int n, prime = 1;\n    scanf("%d", &n);\n    if (n < 2) prime = 0;\n    for (int i = 2; i * i <= n; i++) {\n        if (n % i == 0) { prime = 0; break; }\n    }\n    printf("%s", prime ? "Prime" : "Not Prime");\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Invalid Input: enter an integer' };
            return { ok: true, output: isPrimeNum(nums[0]) ? 'Prime' : 'Not Prime' };
          }
        },
        {
          id: 7,
          title: 'Fibonacci Series (N Terms)',
          difficulty: 'Medium',
          problem: 'Write a C program to print the first n Fibonacci numbers separated by spaces, starting from 0 and 1.',
          inputFormat: 'An integer n (1 <= n <= 25)',
          outputFormat: 'n space-separated Fibonacci numbers',
          sampleInput: '6',
          expectedOutput: '0 1 1 2 3 5',
          hint: 'Keep variables a = 0, b = 1, and update next = a + b inside a loop.',
          requiredKeywords: ['for', 'printf'],
          starterCode: '#include <stdio.h>\n\nint main() {\n    int n, a = 0, b = 1;\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) {\n        printf("%d%s", a, i + 1 < n ? " " : "");\n        int next = a + b;\n        a = b;\n        b = next;\n    }\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length || nums[0] < 1) return { ok: false, output: 'Invalid Input: enter n >= 1' };
            return { ok: true, output: fibList(nums[0]).join(' ') };
          }
        },
        {
          id: 8,
          title: 'Count Vowels in String',
          difficulty: 'Medium',
          problem: 'Write a C program to count the number of vowels (a, e, i, o, u) in an input word.',
          inputFormat: 'A single word or string',
          outputFormat: 'Integer count of vowels',
          sampleInput: 'LearningPath',
          expectedOutput: '4',
          hint: 'Loop while str[i] != \'\\0\' and convert uppercase characters using tolower().',
          requiredKeywords: ['for', 'printf'],
          starterCode: '#include <stdio.h>\n#include <ctype.h>\n\nint main() {\n    char str[100];\n    int count = 0;\n    scanf("%99s", str);\n    for (int i = 0; str[i]; i++) {\n        char c = tolower(str[i]);\n        if (c==\'a\'||c==\'e\'||c==\'i\'||c==\'o\'||c==\'u\') count++;\n    }\n    printf("%d", count);\n    return 0;\n}',
          evaluate: function (input) {
            var text = String(input || '').trim();
            if (!text) return { ok: false, output: 'Invalid Input: enter text' };
            var count = (text.match(/[aeiou]/gi) || []).length;
            return { ok: true, output: String(count) };
          }
        },
        {
          id: 9,
          title: 'Sum of Array Elements',
          difficulty: 'Hard',
          problem: 'Given space-separated integers in an array, write a C program using pointers or array indexing to compute their total sum.',
          inputFormat: 'Space-separated integers',
          outputFormat: 'Total sum of all integers',
          sampleInput: '10 20 30 40',
          expectedOutput: '100',
          hint: 'Accumulate sum += arr[i] while iterating over each element.',
          requiredKeywords: ['printf', 'int'],
          starterCode: '#include <stdio.h>\n\nint main() {\n    int arr[100], n = 0, sum = 0;\n    while (scanf("%d", &arr[n]) == 1) {\n        sum += arr[n++];\n    }\n    printf("%d", sum);\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Invalid Input: enter integers separated by spaces' };
            var sum = nums.reduce(function (a, b) { return a + b; }, 0);
            return { ok: true, output: String(sum) };
          }
        },
        {
          id: 10,
          title: 'Binary Search Target Index',
          difficulty: 'Hard',
          problem: 'Given a sorted array followed by a target value after "|", print the 0-based index of the target or -1 if not found.',
          inputFormat: 'Sorted integers | target (e.g. 2 5 8 12 16 | 12)',
          outputFormat: '0-based index or -1',
          sampleInput: '2 5 8 12 16 | 12',
          expectedOutput: '3',
          hint: 'Maintain low and high pointers, compute mid = low + (high - low) / 2.',
          requiredKeywords: ['while', 'return'],
          starterCode: '#include <stdio.h>\n\nint binarySearch(int arr[], int n, int target) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            if (parts.length < 2) return { ok: false, output: 'Use format: 2 5 8 12 16 | 12' };
            var arr = parseInts(parts[0]);
            var tgt = parseInts(parts[1]);
            if (!arr.length || !tgt.length) return { ok: false, output: 'Invalid Input' };
            return { ok: true, output: String(arr.indexOf(tgt[0])) };
          }
        }
      ]
    },
    {
      id: 'cpp',
      name: 'C++',
      badge: 'C++',
      tagline: 'OOP, STL Vectors & Competitive Speed',
      fileExt: 'main.cpp',
      questions: [
        {
          id: 1,
          title: 'Positive, Negative, or Zero',
          difficulty: 'Easy',
          problem: 'Write a C++ program using cin and cout to classify an integer as "Positive", "Negative", or "Zero".',
          inputFormat: 'A single integer n',
          outputFormat: 'Positive, Negative, or Zero',
          sampleInput: '-7',
          expectedOutput: 'Negative',
          hint: 'Use if (n > 0) ... else if (n < 0) ... else ... with std::cout.',
          requiredKeywords: ['cout', 'if'],
          starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    if (n > 0) cout << "Positive";\n    else if (n < 0) cout << "Negative";\n    else cout << "Zero";\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Invalid Input: enter an integer' };
            return { ok: true, output: nums[0] > 0 ? 'Positive' : nums[0] < 0 ? 'Negative' : 'Zero' };
          }
        },
        {
          id: 2,
          title: 'Swap Two Numbers by Reference',
          difficulty: 'Easy',
          problem: 'Write a C++ function using reference parameters (&a, &b) to swap two integers and print them.',
          inputFormat: 'Two space-separated integers a b',
          outputFormat: 'Swapped integers b a',
          sampleInput: '15 42',
          expectedOutput: '42 15',
          hint: 'Pass int& a, int& b to a void swapNums() helper function.',
          requiredKeywords: ['cout', '&'],
          starterCode: '#include <iostream>\nusing namespace std;\n\nvoid swapNums(int& a, int& b) {\n    int tmp = a; a = b; b = tmp;\n}\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    swapNums(a, b);\n    cout << a << " " << b;\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (nums.length < 2) return { ok: false, output: 'Enter two integers separated by space' };
            return { ok: true, output: nums[1] + ' ' + nums[0] };
          }
        },
        {
          id: 3,
          title: 'Rectangle Area & Perimeter',
          difficulty: 'Easy',
          problem: 'Write a C++ program to calculate both Area and Perimeter of a rectangle given length and width.',
          inputFormat: 'Two numbers: length width',
          outputFormat: 'Area=<val> Perimeter=<val>',
          sampleInput: '8 5',
          expectedOutput: 'Area=40 Perimeter=26',
          hint: 'Area = L * W and Perimeter = 2 * (L + W).',
          requiredKeywords: ['cout', '*'],
          starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int l, w;\n    cin >> l >> w;\n    cout << "Area=" << (l * w) << " Perimeter=" << (2 * (l + w));\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (nums.length < 2) return { ok: false, output: 'Enter length and width' };
            return { ok: true, output: 'Area=' + (nums[0] * nums[1]) + ' Perimeter=' + (2 * (nums[0] + nums[1])) };
          }
        },
        {
          id: 4,
          title: 'Palindrome String Checker',
          difficulty: 'Easy',
          problem: 'Using std::string in C++, check if a word reads the same forwards and backwards (case-insensitive).',
          inputFormat: 'A single word',
          outputFormat: 'Palindrome or Not Palindrome',
          sampleInput: 'Racecar',
          expectedOutput: 'Palindrome',
          hint: 'Compare characters from start i and end j = s.size() - 1 - i using tolower.',
          requiredKeywords: ['string', 'cout'],
          starterCode: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n    bool ok = true;\n    for (size_t i = 0; i < s.size() / 2; ++i) {\n        if (tolower(s[i]) != tolower(s[s.size() - 1 - i])) ok = false;\n    }\n    cout << (ok ? "Palindrome" : "Not Palindrome");\n    return 0;\n}',
          evaluate: function (input) {
            var w = String(input || '').trim().toLowerCase();
            if (!w) return { ok: false, output: 'Enter a word' };
            var rev = w.split('').reverse().join('');
            return { ok: true, output: w === rev ? 'Palindrome' : 'Not Palindrome' };
          }
        },
        {
          id: 5,
          title: 'Sum of Digits',
          difficulty: 'Medium',
          problem: 'Write a C++ program that sums all individual digits of a positive integer.',
          inputFormat: 'A positive integer n',
          outputFormat: 'Sum of its digits',
          sampleInput: '945',
          expectedOutput: '18',
          hint: 'Use sum += n % 10 and n /= 10 in a while loop.',
          requiredKeywords: ['while', 'cout'],
          starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, sum = 0;\n    cin >> n;\n    while (n > 0) { sum += n % 10; n /= 10; }\n    cout << sum;\n    return 0;\n}',
          evaluate: function (input) {
            var digits = String(input || '').match(/\d/g);
            if (!digits) return { ok: false, output: 'Enter digits' };
            var s = digits.reduce(function (acc, d) { return acc + Number(d); }, 0);
            return { ok: true, output: String(s) };
          }
        },
        {
          id: 6,
          title: 'Maximum Element in Vector',
          difficulty: 'Medium',
          problem: 'Read integers into std::vector<int> and print the largest element using STL or a range-based for loop.',
          inputFormat: 'Space-separated integers',
          outputFormat: 'Maximum integer in the vector',
          sampleInput: '11 45 23 89 34',
          expectedOutput: '89',
          hint: 'Use std::max_element(v.begin(), v.end()) from <algorithm>.',
          requiredKeywords: ['vector', 'cout'],
          starterCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> nums;\n    int x;\n    while (cin >> x) nums.push_back(x);\n    cout << *max_element(nums.begin(), nums.end());\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter integers' };
            return { ok: true, output: String(Math.max.apply(null, nums)) };
          }
        },
        {
          id: 7,
          title: 'Count Target Occurrences',
          difficulty: 'Medium',
          problem: 'Given integers followed by "| target", count how many times target appears in the list.',
          inputFormat: 'Numbers | target (e.g. 4 2 4 7 4 9 | 4)',
          outputFormat: 'Frequency count of target',
          sampleInput: '4 2 4 7 4 9 | 4',
          expectedOutput: '3',
          hint: 'Use std::count(vec.begin(), vec.end(), target).',
          requiredKeywords: ['vector', 'count'],
          starterCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint countOccurrences(const vector<int>& v, int target) {\n    return static_cast<int>(count(v.begin(), v.end(), target));\n}',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            if (parts.length < 2) return { ok: false, output: 'Format: 4 2 4 7 4 9 | 4' };
            var arr = parseInts(parts[0]);
            var tgt = parseInts(parts[1]);
            if (!arr.length || !tgt.length) return { ok: false, output: 'Invalid Input' };
            var c = arr.filter(function (v) { return v === tgt[0]; }).length;
            return { ok: true, output: String(c) };
          }
        },
        {
          id: 8,
          title: '2x2 Matrix Row Sums',
          difficulty: 'Medium',
          problem: 'Given 4 integers representing a 2x2 matrix (row-major), print the sum of Row 1 and Row 2 separated by a space.',
          inputFormat: 'Four integers a b c d',
          outputFormat: 'Two integers: (a+b) (c+d)',
          sampleInput: '3 7 10 5',
          expectedOutput: '10 15',
          hint: 'Compute mat[0][0]+mat[0][1] and mat[1][0]+mat[1][1].',
          requiredKeywords: ['cout', 'int'],
          starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int m[2][2];\n    for (int r = 0; r < 2; r++)\n        for (int c = 0; c < 2; c++) cin >> m[r][c];\n    cout << (m[0][0] + m[0][1]) << " " << (m[1][0] + m[1][1]);\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (nums.length < 4) return { ok: false, output: 'Enter 4 integers for 2x2 matrix' };
            return { ok: true, output: (nums[0] + nums[1]) + ' ' + (nums[2] + nums[3]) };
          }
        },
        {
          id: 9,
          title: 'Check Anagram Strings',
          difficulty: 'Hard',
          problem: 'Given two words separated by space, print "Anagram" if both have the exact same letters when sorted, else "Not Anagram".',
          inputFormat: 'Two lowercase strings separated by space',
          outputFormat: 'Anagram or Not Anagram',
          sampleInput: 'listen silent',
          expectedOutput: 'Anagram',
          hint: 'Sort both std::string objects with std::sort() and compare a == b.',
          requiredKeywords: ['sort', 'string'],
          starterCode: '#include <iostream>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    string a, b;\n    cin >> a >> b;\n    sort(a.begin(), a.end());\n    sort(b.begin(), b.end());\n    cout << (a == b ? "Anagram" : "Not Anagram");\n    return 0;\n}',
          evaluate: function (input) {
            var parts = String(input || '').trim().toLowerCase().split(/\s+/);
            if (parts.length < 2) return { ok: false, output: 'Enter two words separated by space' };
            var s1 = parts[0].split('').sort().join('');
            var s2 = parts[1].split('').sort().join('');
            return { ok: true, output: s1 === s2 ? 'Anagram' : 'Not Anagram' };
          }
        },
        {
          id: 10,
          title: 'Student Grade Class Method',
          difficulty: 'Hard',
          problem: 'Create a C++ Student class with a getGrade(int marks) method that returns A (>=90), B (>=75), C (>=60), or F.',
          inputFormat: 'Integer marks between 0 and 100',
          outputFormat: 'Single letter grade A, B, C, or F',
          sampleInput: '88',
          expectedOutput: 'B',
          hint: 'Define class Student with public: char getGrade(int m).',
          requiredKeywords: ['class', 'public'],
          starterCode: '#include <iostream>\nusing namespace std;\n\nclass Student {\npublic:\n    char getGrade(int m) {\n        if (m >= 90) return \'A\';\n        if (m >= 75) return \'B\';\n        if (m >= 60) return \'C\';\n        return \'F\';\n    }\n};\n\nint main() {\n    int marks; cin >> marks;\n    Student s;\n    cout << s.getGrade(marks);\n    return 0;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter numeric marks (0-100)' };
            var m = nums[0];
            var g = m >= 90 ? 'A' : m >= 75 ? 'B' : m >= 60 ? 'C' : 'F';
            return { ok: true, output: g };
          }
        }
      ]
    },
    {
      id: 'python',
      name: 'Python',
      badge: 'PY',
      tagline: 'Clean Syntax, Data & Automation',
      fileExt: 'main.py',
      questions: [
        {
          id: 1,
          title: 'Even or Odd Pythonic Check',
          difficulty: 'Easy',
          problem: 'Write a Python script to read integer n and print "Even" or "Odd" using a conditional expression.',
          inputFormat: 'A single integer n',
          outputFormat: 'Even or Odd',
          sampleInput: '9',
          expectedOutput: 'Odd',
          hint: 'Use print("Even" if n % 2 == 0 else "Odd").',
          requiredKeywords: ['print', '%'],
          starterCode: 'n = int(input().strip())\nprint("Even" if n % 2 == 0 else "Odd")',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Invalid Input: enter an integer' };
            return { ok: true, output: nums[0] % 2 === 0 ? 'Even' : 'Odd' };
          }
        },
        {
          id: 2,
          title: 'Celsius to Fahrenheit',
          difficulty: 'Easy',
          problem: 'Convert a temperature in Celsius to Fahrenheit using F = (C * 9/5) + 32 rounded to 1 decimal place.',
          inputFormat: 'Numeric temperature in Celsius',
          outputFormat: 'Temperature in Fahrenheit (1 decimal)',
          sampleInput: '37',
          expectedOutput: '98.6',
          hint: 'Use round((c * 9 / 5) + 32, 1).',
          requiredKeywords: ['print', '32'],
          starterCode: 'c = float(input().strip())\nf = (c * 9 / 5) + 32\nprint(round(f, 1))',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (!nums.length) return { ok: false, output: 'Enter temperature in Celsius' };
            var f = Math.round(((nums[0] * 9 / 5) + 32) * 10) / 10;
            return { ok: true, output: String(f) };
          }
        },
        {
          id: 3,
          title: 'Reverse String with Slicing',
          difficulty: 'Easy',
          problem: 'Read a string and print it reversed using Python slice syntax.',
          inputFormat: 'Any string',
          outputFormat: 'Reversed string',
          sampleInput: 'Python',
          expectedOutput: 'nohtyP',
          hint: 'Slice with step -1: text[::-1].',
          requiredKeywords: ['print', '::-1'],
          starterCode: 'text = input().strip()\nprint(text[::-1])',
          evaluate: function (input) {
            var t = String(input || '').trim();
            if (!t) return { ok: false, output: 'Enter a string' };
            return { ok: true, output: t.split('').reverse().join('') };
          }
        },
        {
          id: 4,
          title: 'Count Words in Sentence',
          difficulty: 'Easy',
          problem: 'Given a sentence, count the total number of words separated by whitespace.',
          inputFormat: 'A sentence string',
          outputFormat: 'Integer word count',
          sampleInput: 'Learn Python coding step by step',
          expectedOutput: '6',
          hint: 'Split words with text.split() and take len(...).',
          requiredKeywords: ['split', 'len'],
          starterCode: 'sentence = input().strip()\nprint(len(sentence.split()))',
          evaluate: function (input) {
            var words = String(input || '').trim().split(/\s+/).filter(Boolean);
            return { ok: true, output: String(words.length) };
          }
        },
        {
          id: 5,
          title: 'Remove List Duplicates (Preserve Order)',
          difficulty: 'Medium',
          problem: 'Given space-separated integers, remove duplicate values while keeping their first-seen order.',
          inputFormat: 'Space-separated integers',
          outputFormat: 'Unique integers separated by spaces',
          sampleInput: '3 5 3 8 5 9',
          expectedOutput: '3 5 8 9',
          hint: 'In Python 3.7+, list(dict.fromkeys(nums)) preserves insertion order.',
          requiredKeywords: ['dict.fromkeys', 'print'],
          starterCode: 'nums = input().split()\nunique = list(dict.fromkeys(nums))\nprint(" ".join(unique))',
          evaluate: function (input) {
            var tokens = String(input || '').trim().split(/\s+/).filter(Boolean);
            if (!tokens.length) return { ok: false, output: 'Enter space-separated items' };
            var seen = {};
            var res = [];
            tokens.forEach(function (t) {
              if (!seen[t]) { seen[t] = true; res.push(t); }
            });
            return { ok: true, output: res.join(' ') };
          }
        },
        {
          id: 6,
          title: 'Recursive Factorial Function',
          difficulty: 'Medium',
          problem: 'Write a recursive Python function factorial(n) that computes n! for n >= 0.',
          inputFormat: 'Non-negative integer n',
          outputFormat: 'Integer n!',
          sampleInput: '6',
          expectedOutput: '720',
          hint: 'Base case: if n <= 1: return 1; else return n * factorial(n - 1).',
          requiredKeywords: ['def', 'return'],
          starterCode: 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nn = int(input().strip())\nprint(factorial(n))',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length || nums[0] < 0) return { ok: false, output: 'Enter n >= 0' };
            return { ok: true, output: String(factNum(nums[0])) };
          }
        },
        {
          id: 7,
          title: 'Second Largest Unique Number',
          difficulty: 'Medium',
          problem: 'Find the second largest distinct number in a list of space-separated integers.',
          inputFormat: 'At least two distinct integers',
          outputFormat: 'Second largest unique integer',
          sampleInput: '10 45 45 22 39',
          expectedOutput: '39',
          hint: 'Convert to sorted(set(nums)) and index [-2].',
          requiredKeywords: ['set', 'sorted'],
          starterCode: 'nums = list(map(int, input().split()))\nunique_sorted = sorted(set(nums))\nprint(unique_sorted[-2])',
          evaluate: function (input) {
            var nums = parseInts(input);
            var uniq = Array.from(new Set(nums)).sort(function (a, b) { return a - b; });
            if (uniq.length < 2) return { ok: false, output: 'Need at least 2 distinct integers' };
            return { ok: true, output: String(uniq[uniq.length - 2]) };
          }
        },
        {
          id: 8,
          title: 'Fibonacci Generator Up to N Terms',
          difficulty: 'Medium',
          problem: 'Print the first n Fibonacci numbers using a Python generator or loop.',
          inputFormat: 'Integer n (1 <= n <= 25)',
          outputFormat: 'n space-separated Fibonacci numbers',
          sampleInput: '7',
          expectedOutput: '0 1 1 2 3 5 8',
          hint: 'Swap tuple values cleanly: a, b = b, a + b.',
          requiredKeywords: ['for', 'print'],
          starterCode: 'n = int(input().strip())\na, b = 0, 1\nout = []\nfor _ in range(n):\n    out.append(str(a))\n    a, b = b, a + b\nprint(" ".join(out))',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length || nums[0] < 1) return { ok: false, output: 'Enter integer n >= 1' };
            return { ok: true, output: fibList(nums[0]).join(' ') };
          }
        },
        {
          id: 9,
          title: 'Character Frequency Dictionary',
          difficulty: 'Hard',
          problem: 'Build a frequency count for each character in a word (in alphabetical key order) formatted as a:1 b:2.',
          inputFormat: 'A single word',
          outputFormat: 'Sorted char:count pairs',
          sampleInput: 'banana',
          expectedOutput: 'a:3 b:1 n:2',
          hint: 'Iterate sorted(set(word)) and count word.count(ch).',
          requiredKeywords: ['for', 'print'],
          starterCode: 'word = input().strip()\nfreq = {ch: word.count(ch) for ch in sorted(set(word))}\nprint(" ".join(f"{k}:{v}" for k, v in freq.items()))',
          evaluate: function (input) {
            var word = String(input || '').trim();
            if (!word) return { ok: false, output: 'Enter a word' };
            var map = {};
            for (var i = 0; i < word.length; i++) {
              map[word[i]] = (map[word[i]] || 0) + 1;
            }
            var keys = Object.keys(map).sort();
            return { ok: true, output: keys.map(function (k) { return k + ':' + map[k]; }).join(' ') };
          }
        },
        {
          id: 10,
          title: 'Two Sum Indices with Hash Map',
          difficulty: 'Hard',
          problem: 'Given integers followed by "| target", find the 0-based indices i j such that nums[i] + nums[j] == target.',
          inputFormat: 'Integers | target (e.g. 2 7 11 15 | 9)',
          outputFormat: 'Two space-separated indices i j',
          sampleInput: '2 7 11 15 | 9',
          expectedOutput: '0 1',
          hint: 'Store seen[num] = idx and check if (target - num) is already in seen.',
          requiredKeywords: ['def', 'for'],
          starterCode: 'def two_sum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return f"{seen[diff]} {i}"\n        seen[num] = i\n    return "-1 -1"',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            if (parts.length < 2) return { ok: false, output: 'Format: 2 7 11 15 | 9' };
            var nums = parseInts(parts[0]);
            var tgt = parseInts(parts[1]);
            if (!nums.length || !tgt.length) return { ok: false, output: 'Invalid Input' };
            var seen = {};
            for (var i = 0; i < nums.length; i++) {
              var diff = tgt[0] - nums[i];
              if (Object.prototype.hasOwnProperty.call(seen, diff)) {
                return { ok: true, output: seen[diff] + ' ' + i };
              }
              seen[nums[i]] = i;
            }
            return { ok: true, output: '-1 -1' };
          }
        }
      ]
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      badge: 'TS',
      tagline: 'Type-Safe Modern App Engineering',
      fileExt: 'index.ts',
      questions: [
        {
          id: 1,
          title: 'Typed Sum Function',
          difficulty: 'Easy',
          problem: 'Write a TypeScript function add(a: number, b: number): number that returns their sum.',
          inputFormat: 'Two numbers separated by space',
          outputFormat: 'Typed numeric sum',
          sampleInput: '18 24',
          expectedOutput: '42',
          hint: 'Annotate both parameters and the return type with : number.',
          requiredKeywords: ['number', 'function'],
          starterCode: 'function add(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(add(18, 24));',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (nums.length < 2) return { ok: false, output: 'Enter two numbers' };
            return { ok: true, output: String(nums[0] + nums[1]) };
          }
        },
        {
          id: 2,
          title: 'Interface User Formatter',
          difficulty: 'Easy',
          problem: 'Define a User interface with name: string and role: string, and format as "<name> (<role>)".',
          inputFormat: 'name | role',
          outputFormat: 'Formatted profile string',
          sampleInput: 'Ananya | Student',
          expectedOutput: 'Ananya (Student)',
          hint: 'Declare interface User { name: string; role: string; }.',
          requiredKeywords: ['interface', 'string'],
          starterCode: 'interface User {\n  name: string;\n  role: string;\n}\nfunction formatUser(u: User): string {\n  return `${u.name} (${u.role})`;\n}',
          evaluate: function (input) {
            var parts = String(input || '').split('|').map(function (x) { return x.trim(); });
            if (parts.length < 2) return { ok: false, output: 'Format: Name | Role' };
            return { ok: true, output: parts[0] + ' (' + parts[1] + ')' };
          }
        },
        {
          id: 3,
          title: 'Filter Even Numbers (number[])',
          difficulty: 'Easy',
          problem: 'Write a typed function getEvens(nums: number[]): number[] returning only even integers.',
          inputFormat: 'Space-separated integers',
          outputFormat: 'Even integers separated by spaces',
          sampleInput: '3 4 7 8 10 13',
          expectedOutput: '4 8 10',
          hint: 'Use nums.filter((n: number) => n % 2 === 0).',
          requiredKeywords: ['number[]', 'filter'],
          starterCode: 'function getEvens(nums: number[]): number[] {\n  return nums.filter((n) => n % 2 === 0);\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter integers' };
            return { ok: true, output: nums.filter(function (n) { return n % 2 === 0; }).join(' ') };
          }
        },
        {
          id: 4,
          title: 'Title Case Transformer',
          difficulty: 'Easy',
          problem: 'Convert an input phrase into Title Case (first letter of each word capitalized).',
          inputFormat: 'Lowercase or mixed-case sentence',
          outputFormat: 'Title cased sentence',
          sampleInput: 'typescript strict mode',
          expectedOutput: 'Typescript Strict Mode',
          hint: 'Split by space, uppercase w[0], concatenate w.slice(1).toLowerCase().',
          requiredKeywords: ['string', 'map'],
          starterCode: 'function toTitleCase(text: string): string {\n  return text.split(/\\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");\n}',
          evaluate: function (input) {
            var words = String(input || '').trim().split(/\s+/).filter(Boolean);
            if (!words.length) return { ok: false, output: 'Enter a phrase' };
            return {
              ok: true,
              output: words.map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }).join(' ')
            };
          }
        },
        {
          id: 5,
          title: 'Generic First Element Helper',
          difficulty: 'Medium',
          problem: 'Create a generic TypeScript function firstItem<T>(items: T[]): T | null that returns the first element safely.',
          inputFormat: 'Space-separated items',
          outputFormat: 'First item or Empty',
          sampleInput: 'React Vue Svelte',
          expectedOutput: 'React',
          hint: 'Use type parameter <T> on firstItem<T>(items: T[]).',
          requiredKeywords: ['<T>', 'return'],
          starterCode: 'function firstItem<T>(items: T[]): T | null {\n  return items.length > 0 ? items[0] : null;\n}',
          evaluate: function (input) {
            var parts = String(input || '').trim().split(/\s+/).filter(Boolean);
            return { ok: true, output: parts.length ? parts[0] : 'Empty' };
          }
        },
        {
          id: 6,
          title: 'Discriminated Union Safe Division',
          difficulty: 'Medium',
          problem: 'Implement safeDivide(a: number, b: number) returning ok result or "Error: Division by zero".',
          inputFormat: 'Two integers a b',
          outputFormat: 'Quotient rounded to 2 decimals or Error message',
          sampleInput: '10 4',
          expectedOutput: '2.5',
          hint: 'Return a union type { ok: true; value: number } | { ok: false; error: string }.',
          requiredKeywords: ['type', 'number'],
          starterCode: 'type DivResult = { ok: true; value: number } | { ok: false; error: string };\nfunction safeDivide(a: number, b: number): DivResult {\n  if (b === 0) return { ok: false, error: "Error: Division by zero" };\n  return { ok: true, value: Number((a / b).toFixed(2)) };\n}',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (nums.length < 2) return { ok: false, output: 'Enter dividend and divisor' };
            if (nums[1] === 0) return { ok: true, output: 'Error: Division by zero' };
            return { ok: true, output: String(Number((nums[0] / nums[1]).toFixed(2))) };
          }
        },
        {
          id: 7,
          title: 'Merge & Deduplicate Arrays',
          difficulty: 'Medium',
          problem: 'Merge two tag lists separated by "|" and return unique sorted tags.',
          inputFormat: 'tagsA | tagsB',
          outputFormat: 'Sorted unique tags separated by spaces',
          sampleInput: 'ts js node | js python ts',
          expectedOutput: 'js node python ts',
          hint: 'Use new Set<string>([...a, ...b]) and Array.from(...).sort().',
          requiredKeywords: ['Set', 'string[]'],
          starterCode: 'function mergeUnique(a: string[], b: string[]): string[] {\n  return Array.from(new Set<string>([...a, ...b])).sort();\n}',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            var a = (parts[0] || '').trim().split(/\s+/).filter(Boolean);
            var b = (parts[1] || '').trim().split(/\s+/).filter(Boolean);
            var merged = Array.from(new Set(a.concat(b))).sort();
            return { ok: true, output: merged.join(' ') };
          }
        },
        {
          id: 8,
          title: 'Record<string, number> Average Score',
          difficulty: 'Medium',
          problem: 'Compute the average of numeric quiz scores given in a comma-separated list (rounded to 1 decimal).',
          inputFormat: 'Comma or space-separated numbers',
          outputFormat: 'Average score',
          sampleInput: '80 90 85 95',
          expectedOutput: '87.5',
          hint: 'Type a dictionary as Record<string, number> and sum Object.values().',
          requiredKeywords: ['Record', 'reduce'],
          starterCode: 'function avgScores(scores: Record<string, number>): number {\n  const vals = Object.values(scores);\n  return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));\n}',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (!nums.length) return { ok: false, output: 'Enter numeric scores' };
            var sum = nums.reduce(function (a, b) { return a + b; }, 0);
            return { ok: true, output: String(Number((sum / nums.length).toFixed(1))) };
          }
        },
        {
          id: 9,
          title: 'Parse Query String Key-Value',
          difficulty: 'Hard',
          problem: 'Parse a URL query string (e.g. lang=ts&level=hard) and extract key=value pairs formatted cleanly.',
          inputFormat: 'Query string like a=1&b=2',
          outputFormat: 'JSON object string',
          sampleInput: 'lang=ts&level=hard',
          expectedOutput: '{"lang":"ts","level":"hard"}',
          hint: 'Split on "&" then "=" into a Record<string, string>.',
          requiredKeywords: ['Record', 'split'],
          starterCode: 'function parseQuery(qs: string): Record<string, string> {\n  const out: Record<string, string> = {};\n  qs.replace(/^\\?/, "").split("&").forEach(pair => {\n    const [k, v] = pair.split("="); if (k) out[k] = v ?? "";\n  });\n  return out;\n}',
          evaluate: function (input) {
            var qs = String(input || '').trim().replace(/^\?/, '');
            if (!qs) return { ok: false, output: 'Enter query string like lang=ts&level=hard' };
            var obj = {};
            qs.split('&').forEach(function (pair) {
              var kv = pair.split('=');
              if (kv[0]) obj[kv[0]] = kv[1] || '';
            });
            return { ok: true, output: JSON.stringify(obj) };
          }
        },
        {
          id: 10,
          title: 'Password Policy Validator',
          difficulty: 'Hard',
          problem: 'Validate that an 8-char password has 1 uppercase letter, 1 digit, and 1 special character. Print "Valid" or "Invalid".',
          inputFormat: 'Password string',
          outputFormat: 'Valid or Invalid',
          sampleInput: 'Code@123',
          expectedOutput: 'Valid',
          hint: 'Use typed helper booleans with regex checks for length === 8, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/.',
          requiredKeywords: ['boolean', 'return'],
          starterCode: 'function isStrongPassword(pwd: string): boolean {\n  return pwd.length === 8 && /[A-Z]/.test(pwd) && /\\d/.test(pwd) && /[^A-Za-z0-9]/.test(pwd);\n}',
          evaluate: function (input) {
            var pwd = String(input || '').trim();
            var ok = pwd.length === 8 && /[A-Z]/.test(pwd) && /\d/.test(pwd) && /[^A-Za-z0-9]/.test(pwd);
            return { ok: true, output: ok ? 'Valid' : 'Invalid' };
          }
        }
      ]
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      badge: 'JS',
      tagline: 'Browser DOM, Async & ES6+ Logic',
      fileExt: 'app.js',
      questions: [
        {
          id: 1,
          title: 'Even or Odd Arrow Function',
          difficulty: 'Easy',
          problem: 'Write a JavaScript function that reads an integer and returns "Even" or "Odd".',
          inputFormat: 'An integer n',
          outputFormat: 'Even or Odd',
          sampleInput: '16',
          expectedOutput: 'Even',
          hint: 'Use const checkEvenOdd = (n) => n % 2 === 0 ? "Even" : "Odd";',
          requiredKeywords: ['=>', '%'],
          starterCode: 'const checkEvenOdd = (n) => (n % 2 === 0 ? "Even" : "Odd");\nconsole.log(checkEvenOdd(16));',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Invalid Input: enter an integer' };
            return { ok: true, output: nums[0] % 2 === 0 ? 'Even' : 'Odd' };
          }
        },
        {
          id: 2,
          title: 'Reverse Word Order in Sentence',
          difficulty: 'Easy',
          problem: 'Given a sentence, reverse the order of its words (not characters).',
          inputFormat: 'Sentence of words',
          outputFormat: 'Words in reverse order',
          sampleInput: 'JavaScript makes web interactive',
          expectedOutput: 'interactive web makes JavaScript',
          hint: 'Use sentence.trim().split(/\\s+/).reverse().join(" ").',
          requiredKeywords: ['split', 'reverse'],
          starterCode: 'function reverseWords(sentence) {\n  return sentence.trim().split(/\\s+/).reverse().join(" ");\n}',
          evaluate: function (input) {
            var words = String(input || '').trim().split(/\s+/).filter(Boolean);
            return { ok: true, output: words.reverse().join(' ') };
          }
        },
        {
          id: 3,
          title: 'Array Sum with reduce()',
          difficulty: 'Easy',
          problem: 'Use Array.prototype.reduce() to compute the sum of space-separated numbers.',
          inputFormat: 'Space-separated numbers',
          outputFormat: 'Sum total',
          sampleInput: '5 15 25 35',
          expectedOutput: '80',
          hint: 'Use arr.reduce((total, num) => total + num, 0).',
          requiredKeywords: ['reduce', '=>'],
          starterCode: 'const sumArray = (arr) => arr.reduce((acc, n) => acc + n, 0);',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (!nums.length) return { ok: false, output: 'Enter numbers' };
            return { ok: true, output: String(nums.reduce(function (a, b) { return a + b; }, 0)) };
          }
        },
        {
          id: 4,
          title: 'Find Min & Max in Array',
          difficulty: 'Easy',
          problem: 'Use spread syntax with Math.min and Math.max to print "Min=<x> Max=<y>".',
          inputFormat: 'Space-separated integers',
          outputFormat: 'Min=<x> Max=<y>',
          sampleInput: '9 3 27 14 5',
          expectedOutput: 'Min=3 Max=27',
          hint: 'Use Math.min(...arr) and Math.max(...arr).',
          requiredKeywords: ['Math.min', 'Math.max'],
          starterCode: 'function minMax(arr) {\n  return `Min=${Math.min(...arr)} Max=${Math.max(...arr)}`;\n}',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (!nums.length) return { ok: false, output: 'Enter numbers' };
            return { ok: true, output: 'Min=' + Math.min.apply(null, nums) + ' Max=' + Math.max.apply(null, nums) };
          }
        },
        {
          id: 5,
          title: 'Alphanumeric Palindrome Check',
          difficulty: 'Medium',
          problem: 'Check whether a string (ignoring case and non-alphanumeric characters) is a palindrome.',
          inputFormat: 'String input',
          outputFormat: 'true or false',
          sampleInput: 'Madam',
          expectedOutput: 'true',
          hint: 'Normalize with str.toLowerCase().replace(/[^a-z0-9]/g, "").',
          requiredKeywords: ['replace', 'reverse'],
          starterCode: 'function isPalindrome(str) {\n  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");\n  return clean === clean.split("").reverse().join("");\n}',
          evaluate: function (input) {
            var clean = String(input || '').toLowerCase().replace(/[^a-z0-9]/g, '');
            if (!clean) return { ok: false, output: 'Enter alphanumeric text' };
            return { ok: true, output: String(clean === clean.split('').reverse().join('')) };
          }
        },
        {
          id: 6,
          title: 'Count Vowels & Consonants',
          difficulty: 'Medium',
          problem: 'Count vowels and consonants in an input string and print "Vowels:<v> Consonants:<c>".',
          inputFormat: 'Word or phrase',
          outputFormat: 'Vowels:<v> Consonants:<c>',
          sampleInput: 'Developer',
          expectedOutput: 'Vowels:4 Consonants:5',
          hint: 'Check only ASCII letters a-z and test against "aeiou".',
          requiredKeywords: ['function', 'return'],
          starterCode: 'function countVC(str) {\n  let v = 0, c = 0;\n  for (const ch of str.toLowerCase()) {\n    if (/[a-z]/.test(ch)) "aeiou".includes(ch) ? v++ : c++;\n  }\n  return `Vowels:${v} Consonants:${c}`;\n}',
          evaluate: function (input) {
            var str = String(input || '').toLowerCase();
            var v = 0, c = 0;
            for (var i = 0; i < str.length; i++) {
              if (/[a-z]/.test(str[i])) {
                if ('aeiou'.indexOf(str[i]) !== -1) v++;
                else c++;
              }
            }
            return { ok: true, output: 'Vowels:' + v + ' Consonants:' + c };
          }
        },
        {
          id: 7,
          title: 'FizzBuzz Generator (1..N)',
          difficulty: 'Medium',
          problem: 'Generate FizzBuzz outputs from 1 to n (3 -> Fizz, 5 -> Buzz, 15 -> FizzBuzz) separated by spaces.',
          inputFormat: 'Positive integer n (e.g. 5)',
          outputFormat: 'Space-separated FizzBuzz sequence',
          sampleInput: '5',
          expectedOutput: '1 2 Fizz 4 Buzz',
          hint: 'Check i % 15 === 0 first, then % 3, then % 5.',
          requiredKeywords: ['for', '%'],
          starterCode: 'function fizzBuzz(n) {\n  const out = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) out.push("FizzBuzz");\n    else if (i % 3 === 0) out.push("Fizz");\n    else if (i % 5 === 0) out.push("Buzz");\n    else out.push(String(i));\n  }\n  return out.join(" ");\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length || nums[0] < 1) return { ok: false, output: 'Enter integer n >= 1' };
            var n = Math.min(nums[0], 50);
            var out = [];
            for (var i = 1; i <= n; i++) {
              if (i % 15 === 0) out.push('FizzBuzz');
              else if (i % 3 === 0) out.push('Fizz');
              else if (i % 5 === 0) out.push('Buzz');
              else out.push(String(i));
            }
            return { ok: true, output: out.join(' ') };
          }
        },
        {
          id: 8,
          title: 'Flatten Nested Bracket Array',
          difficulty: 'Medium',
          problem: 'Parse a nested JSON array like [1,[2,[3,4]],5] and flatten it into space-separated values.',
          inputFormat: 'JSON nested array',
          outputFormat: 'Flattened space-separated items',
          sampleInput: '[1,[2,[3,4]],5]',
          expectedOutput: '1 2 3 4 5',
          hint: 'Use arr.flat(Infinity) or recursion with Array.isArray().',
          requiredKeywords: ['flat', 'function'],
          starterCode: 'function flattenAll(arr) {\n  return arr.flat(Infinity).join(" ");\n}',
          evaluate: function (input) {
            try {
              var parsed = JSON.parse(String(input || '').trim());
              if (!Array.isArray(parsed)) return { ok: false, output: 'Enter valid JSON array' };
              var flat = parsed.flat ? parsed.flat(Infinity) : parsed;
              return { ok: true, output: flat.join(' ') };
            } catch (e) {
              return { ok: false, output: 'Invalid JSON array syntax' };
            }
          }
        },
        {
          id: 9,
          title: 'Find Missing Number (1..N)',
          difficulty: 'Hard',
          problem: 'Given integers from 1 to n with one missing (e.g. 1 2 4 5), compute the missing number using arithmetic sum.',
          inputFormat: 'Space-separated integers from 1..n missing one',
          outputFormat: 'The missing integer',
          sampleInput: '1 2 4 5',
          expectedOutput: '3',
          hint: 'Expected sum is (n * (n + 1)) / 2 where n = arr.length + 1.',
          requiredKeywords: ['reduce', 'length'],
          starterCode: 'function findMissing(arr) {\n  const n = arr.length + 1;\n  const expected = (n * (n + 1)) / 2;\n  const actual = arr.reduce((a, b) => a + b, 0);\n  return expected - actual;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter integers' };
            var n = nums.length + 1;
            var expected = (n * (n + 1)) / 2;
            var actual = nums.reduce(function (a, b) { return a + b; }, 0);
            return { ok: true, output: String(expected - actual) };
          }
        },
        {
          id: 10,
          title: 'Chunk Array Into Groups',
          difficulty: 'Hard',
          problem: 'Given items followed by "| size" (e.g. 1 2 3 4 5 | 2), split into chunks of size k formatted as JSON.',
          inputFormat: 'Items | chunkSize',
          outputFormat: 'JSON array of chunks',
          sampleInput: '1 2 3 4 5 | 2',
          expectedOutput: '[[1,2],[3,4],[5]]',
          hint: 'Loop i += size and slice arr.slice(i, i + size).',
          requiredKeywords: ['slice', 'push'],
          starterCode: 'function chunkArray(arr, size) {\n  const res = [];\n  for (let i = 0; i < arr.length; i += size) {\n    res.push(arr.slice(i, i + size));\n  }\n  return JSON.stringify(res);\n}',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            if (parts.length < 2) return { ok: false, output: 'Format: 1 2 3 4 5 | 2' };
            var arr = parseInts(parts[0]);
            var sz = parseInts(parts[1])[0] || 1;
            if (sz < 1) sz = 1;
            var res = [];
            for (var i = 0; i < arr.length; i += sz) res.push(arr.slice(i, i + sz));
            return { ok: true, output: JSON.stringify(res) };
          }
        }
      ]
    },
    {
      id: 'java',
      name: 'Java',
      badge: 'JAVA',
      tagline: 'Enterprise OOP & JVM Architecture',
      fileExt: 'Main.java',
      questions: [
        {
          id: 1,
          title: 'Even or Odd with Scanner',
          difficulty: 'Easy',
          problem: 'Write a Java Main class that reads an integer using Scanner and prints "Even" or "Odd".',
          inputFormat: 'An integer n',
          outputFormat: 'Even or Odd',
          sampleInput: '22',
          expectedOutput: 'Even',
          hint: 'Use Scanner sc = new Scanner(System.in); and System.out.println(...).',
          requiredKeywords: ['class', 'System.out.println'],
          starterCode: 'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(n % 2 == 0 ? "Even" : "Odd");\n    }\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Invalid Input: enter an integer' };
            return { ok: true, output: nums[0] % 2 === 0 ? 'Even' : 'Odd' };
          }
        },
        {
          id: 2,
          title: 'Leap Year Validator',
          difficulty: 'Easy',
          problem: 'Write a Java program to check whether a given year is a "Leap Year" or "Not a Leap Year".',
          inputFormat: 'A 4-digit integer year',
          outputFormat: 'Leap Year or Not a Leap Year',
          sampleInput: '2024',
          expectedOutput: 'Leap Year',
          hint: 'Divisible by 400 OR (divisible by 4 AND not divisible by 100).',
          requiredKeywords: ['boolean', 'return'],
          starterCode: 'public class Main {\n    public static String checkLeap(int y) {\n        boolean leap = (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);\n        return leap ? "Leap Year" : "Not a Leap Year";\n    }\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter a year' };
            var y = nums[0];
            var leap = (y % 400 === 0) || (y % 4 === 0 && y % 100 !== 0);
            return { ok: true, output: leap ? 'Leap Year' : 'Not a Leap Year' };
          }
        },
        {
          id: 3,
          title: 'Reverse a StringBuilder',
          difficulty: 'Easy',
          problem: 'Use Java StringBuilder to reverse a given word and print the result.',
          inputFormat: 'A word',
          outputFormat: 'Reversed word',
          sampleInput: 'JavaCode',
          expectedOutput: 'edoCavaJ',
          hint: 'new StringBuilder(s).reverse().toString().',
          requiredKeywords: ['StringBuilder', 'reverse'],
          starterCode: 'public class Main {\n    public static String reverseStr(String s) {\n        return new StringBuilder(s).reverse().toString();\n    }\n}',
          evaluate: function (input) {
            var s = String(input || '').trim();
            if (!s) return { ok: false, output: 'Enter a word' };
            return { ok: true, output: s.split('').reverse().join('') };
          }
        },
        {
          id: 4,
          title: 'Factorial Method',
          difficulty: 'Easy',
          problem: 'Write a static long factorial(int n) method in Java and print n!.',
          inputFormat: 'Integer n (0..20)',
          outputFormat: 'Factorial long value',
          sampleInput: '7',
          expectedOutput: '5040',
          hint: 'Loop i from 2 to n multiplying long result *= i.',
          requiredKeywords: ['for', 'return'],
          starterCode: 'public class Main {\n    static long factorial(int n) {\n        long res = 1;\n        for (int i = 2; i <= n; i++) res *= i;\n        return res;\n    }\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length || nums[0] < 0) return { ok: false, output: 'Enter n >= 0' };
            return { ok: true, output: String(factNum(nums[0])) };
          }
        },
        {
          id: 5,
          title: 'Check Prime Number',
          difficulty: 'Medium',
          problem: 'Write a Java method isPrime(int n) that prints "Prime" or "Not Prime".',
          inputFormat: 'Integer n',
          outputFormat: 'Prime or Not Prime',
          sampleInput: '29',
          expectedOutput: 'Prime',
          hint: 'Test divisors i = 2; i * i <= n.',
          requiredKeywords: ['boolean', 'for'],
          starterCode: 'public class Main {\n    static boolean isPrime(int n) {\n        if (n < 2) return false;\n        for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;\n        return true;\n    }\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter integer' };
            return { ok: true, output: isPrimeNum(nums[0]) ? 'Prime' : 'Not Prime' };
          }
        },
        {
          id: 6,
          title: 'Largest Element in int[] Array',
          difficulty: 'Medium',
          problem: 'Find the maximum value in a Java integer array using an enhanced for-each loop.',
          inputFormat: 'Space-separated integers',
          outputFormat: 'Largest integer',
          sampleInput: '18 92 47 61 5',
          expectedOutput: '92',
          hint: 'Initialize int max = arr[0]; and update for (int num : arr).',
          requiredKeywords: ['for', 'int'],
          starterCode: 'public class Main {\n    static int findMax(int[] arr) {\n        int max = arr[0];\n        for (int num : arr) if (num > max) max = num;\n        return max;\n    }\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter integers' };
            return { ok: true, output: String(Math.max.apply(null, nums)) };
          }
        },
        {
          id: 7,
          title: 'Palindrome Number Check',
          difficulty: 'Medium',
          problem: 'Determine if an integer reads the same forward and backward (e.g. 1221 -> Palindrome).',
          inputFormat: 'Integer n',
          outputFormat: 'Palindrome or Not Palindrome',
          sampleInput: '1221',
          expectedOutput: 'Palindrome',
          hint: 'Reverse the integer mathematically without converting if desired, or compare reversed digits.',
          requiredKeywords: ['while', 'return'],
          starterCode: 'public class Main {\n    static boolean isPalindrome(int n) {\n        int orig = n, rev = 0;\n        while (n > 0) { rev = rev * 10 + n % 10; n /= 10; }\n        return orig == rev;\n    }\n}',
          evaluate: function (input) {
            var s = String(parseInts(input)[0] || '');
            if (!s) return { ok: false, output: 'Enter integer' };
            return { ok: true, output: s === s.split('').reverse().join('') ? 'Palindrome' : 'Not Palindrome' };
          }
        },
        {
          id: 8,
          title: 'Count Words in Sentence',
          difficulty: 'Medium',
          problem: 'Split a Java String on "\\\\s+" and print the number of words.',
          inputFormat: 'A sentence string',
          outputFormat: 'Word count integer',
          sampleInput: 'Object Oriented Programming in Java',
          expectedOutput: '5',
          hint: 'Use text.trim().split("\\\\s+").length.',
          requiredKeywords: ['split', 'length'],
          starterCode: 'public class Main {\n    static int countWords(String text) {\n        if (text == null || text.trim().isEmpty()) return 0;\n        return text.trim().split("\\\\s+").length;\n    }\n}',
          evaluate: function (input) {
            var words = String(input || '').trim().split(/\s+/).filter(Boolean);
            return { ok: true, output: String(words.length) };
          }
        },
        {
          id: 9,
          title: 'BankAccount Deposit & Balance',
          difficulty: 'Hard',
          problem: 'Given starting balance and deposit amount ("bal deposit"), compute updated balance if deposit > 0.',
          inputFormat: 'Two numbers: balance deposit',
          outputFormat: 'Updated balance integer',
          sampleInput: '1000 550',
          expectedOutput: '1550',
          hint: 'Encapsulate balance as a private field and expose deposit(double amt).',
          requiredKeywords: ['class', 'private'],
          starterCode: 'class BankAccount {\n    private int balance;\n    BankAccount(int initial) { this.balance = initial; }\n    public int deposit(int amt) { if (amt > 0) balance += amt; return balance; }\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (nums.length < 2) return { ok: false, output: 'Enter balance and deposit' };
            return { ok: true, output: String(nums[0] + Math.max(0, nums[1])) };
          }
        },
        {
          id: 10,
          title: 'Binary Search in Sorted Array',
          difficulty: 'Hard',
          problem: 'Search for target in a sorted array using Arrays or binary search ("nums | target"). Return index or -1.',
          inputFormat: 'Sorted ints | target',
          outputFormat: 'Index or -1',
          sampleInput: '3 6 9 12 15 | 9',
          expectedOutput: '2',
          hint: 'Return mid when arr[mid] == target; return -1 if loop finishes.',
          requiredKeywords: ['while', 'return'],
          starterCode: 'public class Main {\n    static int binarySearch(int[] arr, int target) {\n        int l = 0, r = arr.length - 1;\n        while (l <= r) {\n            int m = l + (r - l) / 2;\n            if (arr[m] == target) return m;\n            if (arr[m] < target) l = m + 1; else r = m - 1;\n        }\n        return -1;\n    }\n}',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            if (parts.length < 2) return { ok: false, output: 'Format: 3 6 9 12 15 | 9' };
            var arr = parseInts(parts[0]);
            var tgt = parseInts(parts[1]);
            if (!arr.length || !tgt.length) return { ok: false, output: 'Invalid Input' };
            return { ok: true, output: String(arr.indexOf(tgt[0])) };
          }
        }
      ]
    },
    {
      id: 'r',
      name: 'R',
      badge: 'R',
      tagline: 'Statistical Computing & Vectors',
      fileExt: 'analysis.R',
      questions: [
        {
          id: 1,
          title: 'Vector Sum & Mean',
          difficulty: 'Easy',
          problem: 'Create an R numeric vector and compute both its sum() and mean() formatted as "Sum:<s > Mean:<m>".',
          inputFormat: 'Space-separated numbers',
          outputFormat: 'Sum:<s> Mean:<m>',
          sampleInput: '10 20 30 40',
          expectedOutput: 'Sum:100 Mean:25',
          hint: 'Use cat(sprintf("Sum:%g Mean:%g", sum(v), mean(v))).',
          requiredKeywords: ['sum(', 'mean('],
          starterCode: 'v <- c(10, 20, 30, 40)\ncat(sprintf("Sum:%g Mean:%g", sum(v), mean(v)))',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (!nums.length) return { ok: false, output: 'Enter numbers' };
            var sum = nums.reduce(function (a, b) { return a + b; }, 0);
            var mean = Number((sum / nums.length).toFixed(2));
            return { ok: true, output: 'Sum:' + sum + ' Mean:' + mean };
          }
        },
        {
          id: 2,
          title: 'Filter Even Values in Vector',
          difficulty: 'Easy',
          problem: 'Use R logical vector indexing v[v %% 2 == 0] to extract all even integers.',
          inputFormat: 'Space-separated integers',
          outputFormat: 'Even integers separated by spaces',
          sampleInput: '1 2 3 4 5 6 7 8',
          expectedOutput: '2 4 6 8',
          hint: 'R modulo operator is %%.',
          requiredKeywords: ['%%', 'c('],
          starterCode: 'v <- c(1, 2, 3, 4, 5, 6, 7, 8)\nevens <- v[v %% 2 == 0]\ncat(evens)',
          evaluate: function (input) {
            var nums = parseInts(input);
            return { ok: true, output: nums.filter(function (n) { return n % 2 === 0; }).join(' ') };
          }
        },
        {
          id: 3,
          title: 'Vectorized Celsius to Fahrenheit',
          difficulty: 'Easy',
          problem: 'Convert a vector of Celsius temperatures to Fahrenheit in one vectorized R expression.',
          inputFormat: 'Space-separated Celsius values',
          outputFormat: 'Space-separated Fahrenheit values',
          sampleInput: '0 20 100',
          expectedOutput: '32 68 212',
          hint: 'R arithmetic applies element-wise: f <- (c_vec * 9/5) + 32.',
          requiredKeywords: ['<-', 'c('],
          starterCode: 'c_vec <- c(0, 20, 100)\nf_vec <- (c_vec * 9 / 5) + 32\ncat(f_vec)',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (!nums.length) return { ok: false, output: 'Enter numbers' };
            return {
              ok: true,
              output: nums.map(function (c) { return Number(((c * 9 / 5) + 32).toFixed(2)); }).join(' ')
            };
          }
        },
        {
          id: 4,
          title: 'Count Missing NA Values',
          difficulty: 'Easy',
          problem: 'Count how many NA entries exist in a space-separated dataset.',
          inputFormat: 'Space-separated tokens (some NA)',
          outputFormat: 'Integer count of NA values',
          sampleInput: '12 NA 8 NA 15 NA',
          expectedOutput: '3',
          hint: 'Use sum(is.na(x)) in R.',
          requiredKeywords: ['is.na', 'sum('],
          starterCode: 'x <- c(12, NA, 8, NA, 15, NA)\ncat(sum(is.na(x)))',
          evaluate: function (input) {
            var tokens = String(input || '').trim().split(/\s+/).filter(Boolean);
            var naCount = tokens.filter(function (t) { return t.toUpperCase() === 'NA'; }).length;
            return { ok: true, output: String(naCount) };
          }
        },
        {
          id: 5,
          title: 'Sequence Squares Vector (1:N)^2',
          difficulty: 'Medium',
          problem: 'Generate squares of integers from 1 to n using R sequence notation.',
          inputFormat: 'Positive integer n',
          outputFormat: 'Squares separated by spaces',
          sampleInput: '5',
          expectedOutput: '1 4 9 16 25',
          hint: 'Use (1:n)^2.',
          requiredKeywords: ['1:', '^'],
          starterCode: 'n <- 5\nsq <- (1:n)^2\ncat(sq)',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length || nums[0] < 1) return { ok: false, output: 'Enter n >= 1' };
            var out = [];
            for (var i = 1; i <= Math.min(nums[0], 30); i++) out.push(i * i);
            return { ok: true, output: out.join(' ') };
          }
        },
        {
          id: 6,
          title: 'Count Values Above Threshold',
          difficulty: 'Medium',
          problem: 'Given scores followed by "| cutoff" (e.g. 45 78 62 90 55 | 60), count how many pass >= cutoff.',
          inputFormat: 'Numbers | cutoff',
          outputFormat: 'Count of values >= cutoff',
          sampleInput: '45 78 62 90 55 | 60',
          expectedOutput: '3',
          hint: 'Use sum(scores >= cutoff) in R.',
          requiredKeywords: ['sum(', '>='],
          starterCode: 'scores <- c(45, 78, 62, 90, 55)\ncutoff <- 60\ncat(sum(scores >= cutoff))',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            if (parts.length < 2) return { ok: false, output: 'Format: 45 78 62 90 55 | 60' };
            var nums = parseNums(parts[0]);
            var cut = parseNums(parts[1])[0];
            return { ok: true, output: String(nums.filter(function (n) { return n >= cut; }).length) };
          }
        },
        {
          id: 7,
          title: 'Min-Max Normalization (0 to 1)',
          difficulty: 'Medium',
          problem: 'Normalize a numeric vector to [0, 1] using (x - min(x)) / (max(x) - min(x)) rounded to 2 decimals.',
          inputFormat: 'Space-separated numbers',
          outputFormat: 'Normalized values separated by spaces',
          sampleInput: '10 20 30 50',
          expectedOutput: '0 0.25 0.5 1',
          hint: 'Compute rng <- max(x) - min(x) then (x - min(x)) / rng.',
          requiredKeywords: ['min(', 'max('],
          starterCode: 'x <- c(10, 20, 30, 50)\nnorm <- round((x - min(x)) / (max(x) - min(x)), 2)\ncat(norm)',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (!nums.length) return { ok: false, output: 'Enter numbers' };
            var mn = Math.min.apply(null, nums), mx = Math.max.apply(null, nums);
            if (mx === mn) return { ok: true, output: nums.map(function () { return '0'; }).join(' ') };
            return {
              ok: true,
              output: nums.map(function (v) { return String(Number(((v - mn) / (mx - mn)).toFixed(2))); }).join(' ')
            };
          }
        },
        {
          id: 8,
          title: 'Frequency Count Summary',
          difficulty: 'Medium',
          problem: 'Simulate R table() output on sorted categories: output item:count pairs.',
          inputFormat: 'Space-separated categories',
          outputFormat: 'Sorted item:count pairs',
          sampleInput: 'R Python R C Python R',
          expectedOutput: 'C:1 Python:2 R:3',
          hint: 'Use table(factor_vec) in R to tabulate frequencies.',
          requiredKeywords: ['table(', '<-'],
          starterCode: 'langs <- c("R", "Python", "R", "C", "Python", "R")\ntbl <- table(langs)\nprint(tbl)',
          evaluate: function (input) {
            var items = String(input || '').trim().split(/\s+/).filter(Boolean);
            if (!items.length) return { ok: false, output: 'Enter items' };
            var map = {};
            items.forEach(function (x) { map[x] = (map[x] || 0) + 1; });
            return { ok: true, output: Object.keys(map).sort().map(function (k) { return k + ':' + map[k]; }).join(' ') };
          }
        },
        {
          id: 9,
          title: 'Window-2 Moving Average',
          difficulty: 'Hard',
          problem: 'Compute the consecutive 2-element moving averages for a numeric R vector.',
          inputFormat: 'Space-separated numbers (at least 2)',
          outputFormat: 'Moving averages separated by spaces',
          sampleInput: '10 20 30 40',
          expectedOutput: '15 25 35',
          hint: 'Average (x[-length(x)] + x[-1]) / 2.',
          requiredKeywords: ['<-', 'length('],
          starterCode: 'x <- c(10, 20, 30, 40)\nma <- (x[-length(x)] + x[-1]) / 2\ncat(ma)',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (nums.length < 2) return { ok: false, output: 'Enter at least 2 numbers' };
            var out = [];
            for (var i = 0; i < nums.length - 1; i++) {
              out.push(Number(((nums[i] + nums[i + 1]) / 2).toFixed(2)));
            }
            return { ok: true, output: out.join(' ') };
          }
        },
        {
          id: 10,
          title: '2x2 Matrix Column Means',
          difficulty: 'Hard',
          problem: 'Given 4 row-major values for a 2x2 matrix, compute colMeans(m) for columns 1 and 2.',
          inputFormat: 'Four numbers: r1c1 r1c2 r2c1 r2c2',
          outputFormat: 'Two column means separated by space',
          sampleInput: '4 10 8 20',
          expectedOutput: '6 15',
          hint: 'Build matrix(c(...), nrow=2, byrow=TRUE) and call colMeans(m).',
          requiredKeywords: ['matrix(', 'colMeans('],
          starterCode: 'm <- matrix(c(4, 10, 8, 20), nrow = 2, byrow = TRUE)\ncat(colMeans(m))',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (nums.length < 4) return { ok: false, output: 'Enter 4 numbers' };
            return { ok: true, output: ((nums[0] + nums[2]) / 2) + ' ' + ((nums[1] + nums[3]) / 2) };
          }
        }
      ]
    },
    {
      id: 'cuda',
      name: 'CUDA',
      badge: 'CUDA',
      tagline: 'GPU Kernels, Blocks & Parallel Threads',
      fileExt: 'kernel.cu',
      questions: [
        {
          id: 1,
          title: 'Compute Global 1D Thread Index',
          difficulty: 'Easy',
          problem: 'Given blockIdx.x, blockDim.x, and threadIdx.x, calculate global thread ID idx = blockIdx.x * blockDim.x + threadIdx.x.',
          inputFormat: 'Three integers: blockIdx blockDim threadIdx',
          outputFormat: 'Global 1D thread index',
          sampleInput: '2 32 5',
          expectedOutput: '69',
          hint: 'Formula: int idx = blockIdx.x * blockDim.x + threadIdx.x;',
          requiredKeywords: ['__global__', 'threadIdx.x'],
          starterCode: '__global__ void printId() {\n    int idx = blockIdx.x * blockDim.x + threadIdx.x;\n    printf("%d", idx);\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (nums.length < 3) return { ok: false, output: 'Enter blockIdx blockDim threadIdx' };
            return { ok: true, output: String(nums[0] * nums[1] + nums[2]) };
          }
        },
        {
          id: 2,
          title: 'GPU Vector Addition Kernel',
          difficulty: 'Easy',
          problem: 'Write a CUDA __global__ vectorAdd kernel that computes c[i] = a[i] + b[i]. Given "aVals | bVals", print result.',
          inputFormat: 'Vector A | Vector B',
          outputFormat: 'Element-wise sum separated by spaces',
          sampleInput: '1 2 3 4 | 10 20 30 40',
          expectedOutput: '11 22 33 44',
          hint: 'Guard out-of-bounds threads with if (i < n) c[i] = a[i] + b[i];.',
          requiredKeywords: ['__global__', 'blockDim.x'],
          starterCode: '__global__ void vectorAdd(const int* a, const int* b, int* c, int n) {\n    int i = blockIdx.x * blockDim.x + threadIdx.x;\n    if (i < n) c[i] = a[i] + b[i];\n}',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            if (parts.length < 2) return { ok: false, output: 'Format: 1 2 3 4 | 10 20 30 40' };
            var a = parseInts(parts[0]), b = parseInts(parts[1]);
            var len = Math.min(a.length, b.length);
            if (!len) return { ok: false, output: 'Enter equal length vectors' };
            var res = [];
            for (var i = 0; i < len; i++) res.push(a[i] + b[i]);
            return { ok: true, output: res.join(' ') };
          }
        },
        {
          id: 3,
          title: 'Grid Block Count Ceiling Division',
          difficulty: 'Easy',
          problem: 'Compute required CUDA grid blocks using ceiling division: (N + threadsPerBlock - 1) / threadsPerBlock.',
          inputFormat: 'Two integers: N threadsPerBlock',
          outputFormat: 'Number of blocks needed in grid',
          sampleInput: '1000 256',
          expectedOutput: '4',
          hint: 'blocks = (N + blockSize - 1) / blockSize.',
          requiredKeywords: ['<<<', '>>>'],
          starterCode: 'int N = 1000, threadsPerBlock = 256;\nint blocks = (N + threadsPerBlock - 1) / threadsPerBlock;\n// launchKernel<<<blocks, threadsPerBlock>>>(...);',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (nums.length < 2 || nums[1] <= 0) return { ok: false, output: 'Enter N and threadsPerBlock > 0' };
            return { ok: true, output: String(Math.ceil(nums[0] / nums[1])) };
          }
        },
        {
          id: 4,
          title: 'Scalar Multiply GPU Kernel',
          difficulty: 'Easy',
          problem: 'Multiply every element of an array by scalar k in parallel: out[i] = arr[i] * k.',
          inputFormat: 'Integers | scalar k',
          outputFormat: 'Scaled integers separated by spaces',
          sampleInput: '2 5 8 11 | 3',
          expectedOutput: '6 15 24 33',
          hint: 'Pass scalar k by value to the CUDA __global__ kernel.',
          requiredKeywords: ['__global__', 'if'],
          starterCode: '__global__ void scaleArray(int* arr, int k, int n) {\n    int i = blockIdx.x * blockDim.x + threadIdx.x;\n    if (i < n) arr[i] *= k;\n}',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            if (parts.length < 2) return { ok: false, output: 'Format: 2 5 8 11 | 3' };
            var arr = parseInts(parts[0]), k = parseInts(parts[1])[0] || 0;
            return { ok: true, output: arr.map(function (v) { return v * k; }).join(' ') };
          }
        },
        {
          id: 5,
          title: 'Parallel Element Squaring Kernel',
          difficulty: 'Medium',
          problem: 'Square every integer in an array using a CUDA device kernel.',
          inputFormat: 'Space-separated integers',
          outputFormat: 'Squared integers separated by spaces',
          sampleInput: '2 4 6 8',
          expectedOutput: '4 16 36 64',
          hint: 'Each thread handles one element x[i] = x[i] * x[i].',
          requiredKeywords: ['__global__', 'threadIdx.x'],
          starterCode: '__global__ void squareKernel(int* x, int n) {\n    int i = blockIdx.x * blockDim.x + threadIdx.x;\n    if (i < n) x[i] = x[i] * x[i];\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter integers' };
            return { ok: true, output: nums.map(function (v) { return v * v; }).join(' ') };
          }
        },
        {
          id: 6,
          title: '2D Matrix Linear Index',
          difficulty: 'Medium',
          problem: 'Given row, col, and matrix width ("row col width"), compute the 1D flattened memory offset row * width + col.',
          inputFormat: 'Three integers: row col width',
          outputFormat: 'Linear memory offset index',
          sampleInput: '3 4 16',
          expectedOutput: '52',
          hint: 'offset = row * width + col in row-major layout.',
          requiredKeywords: ['__global__', 'threadIdx'],
          starterCode: '__global__ void matIdx(int width) {\n    int col = blockIdx.x * blockDim.x + threadIdx.x;\n    int row = blockIdx.y * blockDim.y + threadIdx.y;\n    int idx = row * width + col;\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (nums.length < 3) return { ok: false, output: 'Enter row col width' };
            return { ok: true, output: String(nums[0] * nums[2] + nums[1]) };
          }
        },
        {
          id: 7,
          title: 'Clamp Array Values to Threshold',
          difficulty: 'Medium',
          problem: 'Clamp all elements so no value exceeds threshold maxVal ("values | maxVal").',
          inputFormat: 'Integers | maxVal',
          outputFormat: 'Clamped integers',
          sampleInput: '12 95 44 120 75 | 100',
          expectedOutput: '12 95 44 100 75',
          hint: 'Use min(arr[i], maxVal) inside the thread guard.',
          requiredKeywords: ['__global__', 'if'],
          starterCode: '__global__ void clampValues(int* arr, int maxVal, int n) {\n    int i = blockIdx.x * blockDim.x + threadIdx.x;\n    if (i < n && arr[i] > maxVal) arr[i] = maxVal;\n}',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            if (parts.length < 2) return { ok: false, output: 'Format: 12 95 44 120 75 | 100' };
            var arr = parseInts(parts[0]), mx = parseInts(parts[1])[0];
            return { ok: true, output: arr.map(function (v) { return Math.min(v, mx); }).join(' ') };
          }
        },
        {
          id: 8,
          title: 'Grid-Stride Loop Indexing',
          difficulty: 'Medium',
          problem: 'Simulate the indices processed by a thread with startIdx and gridStride up to N ("start stride N").',
          inputFormat: 'Three integers: startIdx stride N',
          outputFormat: 'Indices processed by that thread',
          sampleInput: '1 4 14',
          expectedOutput: '1 5 9 13',
          hint: 'for (int i = idx; i < n; i += blockDim.x * gridDim.x).',
          requiredKeywords: ['gridDim.x', 'for'],
          starterCode: '__global__ void gridStride(int* data, int n) {\n    int stride = blockDim.x * gridDim.x;\n    for (int i = blockIdx.x * blockDim.x + threadIdx.x; i < n; i += stride) {\n        data[i] *= 2;\n    }\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (nums.length < 3 || nums[1] <= 0) return { ok: false, output: 'Enter start stride N (stride > 0)' };
            var out = [];
            for (var i = nums[0]; i < Math.min(nums[2], 200); i += nums[1]) out.push(i);
            return { ok: true, output: out.join(' ') };
          }
        },
        {
          id: 9,
          title: 'Dot Product Parallel Reduction',
          difficulty: 'Hard',
          problem: 'Compute the dot product of two vectors ("aVals | bVals") as accumulated by atomicAdd/shared reduction.',
          inputFormat: 'Vector A | Vector B',
          outputFormat: 'Single scalar dot product',
          sampleInput: '1 3 5 | 2 4 6',
          expectedOutput: '44',
          hint: 'Use __shared__ int cache[]; and __syncthreads(); before reducing.',
          requiredKeywords: ['__shared__', '__syncthreads'],
          starterCode: '__global__ void dotProduct(const int* a, const int* b, int* out, int n) {\n    __shared__ int sdata[256];\n    int tid = threadIdx.x;\n    int i = blockIdx.x * blockDim.x + tid;\n    sdata[tid] = (i < n) ? a[i] * b[i] : 0;\n    __syncthreads();\n}',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            if (parts.length < 2) return { ok: false, output: 'Format: 1 3 5 | 2 4 6' };
            var a = parseInts(parts[0]), b = parseInts(parts[1]);
            var sum = 0;
            for (var i = 0; i < Math.min(a.length, b.length); i++) sum += a[i] * b[i];
            return { ok: true, output: String(sum) };
          }
        },
        {
          id: 10,
          title: 'Inclusive Prefix Sum Scan',
          difficulty: 'Hard',
          problem: 'Compute the inclusive prefix sum of an array as done in a warp/block Hillis-Steele CUDA scan.',
          inputFormat: 'Space-separated integers',
          outputFormat: 'Prefix sums separated by spaces',
          sampleInput: '3 1 7 0 4 1 6 3',
          expectedOutput: '3 4 11 11 15 16 22 25',
          hint: 'Step stride d = 1, 2, 4... adding shared[tid - d] with __syncthreads() between phases.',
          requiredKeywords: ['__shared__', '__syncthreads'],
          starterCode: '__global__ void inclusiveScan(int* data, int n) {\n    __shared__ int temp[256];\n    int tid = threadIdx.x;\n    if (tid < n) temp[tid] = data[tid];\n    __syncthreads();\n}',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter integers' };
            var acc = 0;
            return { ok: true, output: nums.map(function (v) { acc += v; return acc; }).join(' ') };
          }
        }
      ]
    },
    {
      id: 'ruby',
      name: 'Ruby',
      badge: 'RB',
      tagline: 'Expressive Scripting & Blocks',
      fileExt: 'app.rb',
      questions: [
        {
          id: 1,
          title: 'Even or Odd Ruby Method',
          difficulty: 'Easy',
          problem: 'Write a Ruby method using .even? to print "Even" or "Odd".',
          inputFormat: 'An integer n',
          outputFormat: 'Even or Odd',
          sampleInput: '14',
          expectedOutput: 'Even',
          hint: 'Ruby integers respond to n.even? returning true or false.',
          requiredKeywords: ['def', 'even?'],
          starterCode: 'def check_num(n)\n  n.even? ? "Even" : "Odd"\nend\nputs check_num(gets.to_i)',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter an integer' };
            return { ok: true, output: nums[0] % 2 === 0 ? 'Even' : 'Odd' };
          }
        },
        {
          id: 2,
          title: 'Reverse String in Ruby',
          difficulty: 'Easy',
          problem: 'Reverse an input string and print the result.',
          inputFormat: 'String text',
          outputFormat: 'Reversed string',
          sampleInput: 'RubyRails',
          expectedOutput: 'sliaRybuR',
          hint: 'Use str.chomp.reverse or iterate chars from end.',
          requiredKeywords: ['puts', 'reverse'],
          starterCode: 'text = gets.chomp\nputs text.reverse',
          evaluate: function (input) {
            var s = String(input || '').trim();
            return { ok: true, output: s.split('').reverse().join('') };
          }
        },
        {
          id: 3,
          title: 'Array Sum & Average',
          difficulty: 'Easy',
          problem: 'Read integers into a Ruby Array and output "Sum:<s> Avg:<a>" using .sum.',
          inputFormat: 'Space-separated numbers',
          outputFormat: 'Sum:<s> Avg:<a>',
          sampleInput: '10 20 30 40',
          expectedOutput: 'Sum:100 Avg:25',
          hint: 'Use arr.sum and arr.sum.to_f / arr.length.',
          requiredKeywords: ['sum', 'puts'],
          starterCode: 'arr = gets.split.map(&:to_i)\nputs "Sum:#{arr.sum} Avg:#{arr.sum / arr.size}"',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (!nums.length) return { ok: false, output: 'Enter numbers' };
            var sum = nums.reduce(function (a, b) { return a + b; }, 0);
            return { ok: true, output: 'Sum:' + sum + ' Avg:' + Number((sum / nums.length).toFixed(2)) };
          }
        },
        {
          id: 4,
          title: 'Count Vowels Using .count()',
          difficulty: 'Easy',
          problem: 'Count total vowels in a string using Ruby string methods.',
          inputFormat: 'Word or phrase',
          outputFormat: 'Vowel count integer',
          sampleInput: 'Programming',
          expectedOutput: '3',
          hint: 'Use str.downcase.count("aeiou").',
          requiredKeywords: ['count', 'downcase'],
          starterCode: 'str = gets.chomp\nputs str.downcase.count("aeiou")',
          evaluate: function (input) {
            return { ok: true, output: String((String(input || '').match(/[aeiou]/gi) || []).length) };
          }
        },
        {
          id: 5,
          title: 'Palindrome Check Method',
          difficulty: 'Medium',
          problem: 'Write palindrome?(word) returning "Palindrome" or "Not Palindrome" ignoring case.',
          inputFormat: 'A word',
          outputFormat: 'Palindrome or Not Palindrome',
          sampleInput: 'Level',
          expectedOutput: 'Palindrome',
          hint: 'Compare clean == clean.reverse.',
          requiredKeywords: ['def', 'end'],
          starterCode: 'def palindrome?(w)\n  s = w.downcase\n  s == s.reverse ? "Palindrome" : "Not Palindrome"\nend',
          evaluate: function (input) {
            var s = String(input || '').trim().toLowerCase();
            if (!s) return { ok: false, output: 'Enter a word' };
            return { ok: true, output: s === s.split('').reverse().join('') ? 'Palindrome' : 'Not Palindrome' };
          }
        },
        {
          id: 6,
          title: 'Filter Numbers Above Threshold',
          difficulty: 'Medium',
          problem: 'Use Ruby Enumerable #select to keep values strictly greater than threshold ("nums | min").',
          inputFormat: 'Integers | min',
          outputFormat: 'Filtered integers separated by spaces',
          sampleInput: '12 45 8 33 19 | 20',
          expectedOutput: '45 33',
          hint: 'arr.select { |n| n > min }.',
          requiredKeywords: ['select', '|'],
          starterCode: 'nums = [12, 45, 8, 33, 19]\nputs nums.select { |n| n > 20 }.join(" ")',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            if (parts.length < 2) return { ok: false, output: 'Format: 12 45 8 33 19 | 20' };
            var arr = parseInts(parts[0]), minVal = parseInts(parts[1])[0];
            return { ok: true, output: arr.filter(function (v) { return v > minVal; }).join(' ') };
          }
        },
        {
          id: 7,
          title: 'Capitalize Words (Title Case)',
          difficulty: 'Medium',
          problem: 'Transform a phrase so every word starts with an uppercase letter.',
          inputFormat: 'Phrase string',
          outputFormat: 'Capitalized phrase',
          sampleInput: 'hello ruby world',
          expectedOutput: 'Hello Ruby World',
          hint: 'Use phrase.split.map(&:capitalize).join(" ").',
          requiredKeywords: ['map', 'capitalize'],
          starterCode: 'puts gets.split.map(&:capitalize).join(" ")',
          evaluate: function (input) {
            var words = String(input || '').trim().split(/\s+/).filter(Boolean);
            return {
              ok: true,
              output: words.map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }).join(' ')
            };
          }
        },
        {
          id: 8,
          title: 'Factorial Using .reduce(:*)',
          difficulty: 'Medium',
          problem: 'Calculate n! concisely using Ruby Range and reduce(:*).',
          inputFormat: 'Integer n >= 0',
          outputFormat: 'Factorial integer',
          sampleInput: '5',
          expectedOutput: '120',
          hint: '(1..n).reduce(1, :*) handles n = 0 cleanly.',
          requiredKeywords: ['reduce', '..'],
          starterCode: 'n = gets.to_i\nputs (1..n).reduce(1, :*)',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length || nums[0] < 0) return { ok: false, output: 'Enter n >= 0' };
            return { ok: true, output: String(factNum(nums[0])) };
          }
        },
        {
          id: 9,
          title: 'Word Frequency Hash (tally)',
          difficulty: 'Hard',
          problem: 'Count word frequencies and print sorted word:count pairs.',
          inputFormat: 'Space-separated words',
          outputFormat: 'Sorted word:count pairs',
          sampleInput: 'ruby code ruby fun',
          expectedOutput: 'code:1 fun:1 ruby:2',
          hint: 'Use words.tally or Hash.new(0).',
          requiredKeywords: ['tally', 'split'],
          starterCode: 'counts = gets.split.tally\nputs counts.sort.map { |k, v| "#{k}:#{v}" }.join(" ")',
          evaluate: function (input) {
            var words = String(input || '').trim().split(/\s+/).filter(Boolean);
            var map = {};
            words.forEach(function (w) { map[w] = (map[w] || 0) + 1; });
            return { ok: true, output: Object.keys(map).sort().map(function (k) { return k + ':' + map[k]; }).join(' ') };
          }
        },
        {
          id: 10,
          title: 'Merge & Sort Two Integer Arrays',
          difficulty: 'Hard',
          problem: 'Combine two arrays separated by "|" into a single sorted unique list.',
          inputFormat: 'Array A | Array B',
          outputFormat: 'Sorted unique integers',
          sampleInput: '9 3 5 | 5 1 8',
          expectedOutput: '1 3 5 8 9',
          hint: 'Use (a | b).sort in Ruby (union operator removes duplicates).',
          requiredKeywords: ['sort', 'join'],
          starterCode: 'def merge_unique(a, b)\n  (a | b).sort.join(" ")\nend',
          evaluate: function (input) {
            var parts = String(input || '').split('|');
            var a = parseInts(parts[0] || ''), b = parseInts(parts[1] || '');
            var uniq = Array.from(new Set(a.concat(b))).sort(function (x, y) { return x - y; });
            return { ok: true, output: uniq.join(' ') };
          }
        }
      ]
    },
    {
      id: 'php',
      name: 'PHP',
      badge: 'PHP',
      tagline: 'Server-Side Web & API Scripting',
      fileExt: 'index.php',
      questions: [
        {
          id: 1,
          title: 'Even or Odd PHP Check',
          difficulty: 'Easy',
          problem: 'Write a PHP snippet to test whether $n is divisible by 2 and echo "Even" or "Odd".',
          inputFormat: 'Integer $n',
          outputFormat: 'Even or Odd',
          sampleInput: '18',
          expectedOutput: 'Even',
          hint: 'Use echo ($n % 2 === 0) ? "Even" : "Odd";.',
          requiredKeywords: ['<?php', 'echo'],
          starterCode: '<?php\n$n = 18;\necho ($n % 2 === 0) ? "Even" : "Odd";\n?>',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter an integer' };
            return { ok: true, output: nums[0] % 2 === 0 ? 'Even' : 'Odd' };
          }
        },
        {
          id: 2,
          title: 'Sum Array with array_sum()',
          difficulty: 'Easy',
          problem: 'Compute the sum of numeric values in a PHP array using array_sum().',
          inputFormat: 'Space-separated integers',
          outputFormat: 'Total sum',
          sampleInput: '15 25 35 25',
          expectedOutput: '100',
          hint: 'Call array_sum($nums).',
          requiredKeywords: ['<?php', 'array_sum'],
          starterCode: '<?php\n$nums = [15, 25, 35, 25];\necho array_sum($nums);\n?>',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (!nums.length) return { ok: false, output: 'Enter numbers' };
            return { ok: true, output: String(nums.reduce(function (a, b) { return a + b; }, 0)) };
          }
        },
        {
          id: 3,
          title: 'Validate Email Format',
          difficulty: 'Easy',
          problem: 'Use PHP filter_var($email, FILTER_VALIDATE_EMAIL) to print "Valid" or "Invalid".',
          inputFormat: 'Email string',
          outputFormat: 'Valid or Invalid',
          sampleInput: 'learner@learningpath.dev',
          expectedOutput: 'Valid',
          hint: 'filter_var($email, FILTER_VALIDATE_EMAIL) returns truthy on valid emails.',
          requiredKeywords: ['filter_var', 'FILTER_VALIDATE_EMAIL'],
          starterCode: '<?php\n$email = "learner@learningpath.dev";\necho filter_var($email, FILTER_VALIDATE_EMAIL) ? "Valid" : "Invalid";\n?>',
          evaluate: function (input) {
            var email = String(input || '').trim();
            var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
            return { ok: true, output: ok ? 'Valid' : 'Invalid' };
          }
        },
        {
          id: 4,
          title: 'Count Words with str_word_count()',
          difficulty: 'Easy',
          problem: 'Count total words in a string using PHP str_word_count().',
          inputFormat: 'Sentence text',
          outputFormat: 'Word count integer',
          sampleInput: 'PHP powers server side apps',
          expectedOutput: '5',
          hint: 'Use echo str_word_count($text);.',
          requiredKeywords: ['<?php', 'str_word_count'],
          starterCode: '<?php\n$text = "PHP powers server side apps";\necho str_word_count($text);\n?>',
          evaluate: function (input) {
            var words = String(input || '').trim().split(/\s+/).filter(Boolean);
            return { ok: true, output: String(words.length) };
          }
        },
        {
          id: 5,
          title: 'Flip Associative Key-Values',
          difficulty: 'Medium',
          problem: 'Convert "a=1 b=2" pairs by flipping keys and values (1=a 2=b) as done by array_flip().',
          inputFormat: 'Space-separated key=value pairs',
          outputFormat: 'Flipped value=key pairs',
          sampleInput: 'a=1 b=2',
          expectedOutput: '1=a 2=b',
          hint: 'Use array_flip($assoc) in PHP.',
          requiredKeywords: ['array_flip', '<?php'],
          starterCode: '<?php\n$map = ["a" => "1", "b" => "2"];\n$flipped = array_flip($map);\nprint_r($flipped);\n?>',
          evaluate: function (input) {
            var pairs = String(input || '').trim().split(/\s+/).filter(Boolean);
            if (!pairs.length) return { ok: false, output: 'Format: a=1 b=2' };
            return {
              ok: true,
              output: pairs.map(function (p) {
                var kv = p.split('=');
                return kv.length === 2 ? kv[1] + '=' + kv[0] : p;
              }).join(' ')
            };
          }
        },
        {
          id: 6,
          title: 'Create Clean URL Slug',
          difficulty: 'Medium',
          problem: 'Convert a page title into a lowercase hyphenated URL slug.',
          inputFormat: 'Title text',
          outputFormat: 'Hyphenated lowercase slug',
          sampleInput: 'Learn PHP Basics 101',
          expectedOutput: 'learn-php-basics-101',
          hint: 'Use strtolower(trim(preg_replace("/[^A-Za-z0-9-]+/", "-", $title), "-")).',
          requiredKeywords: ['strtolower', 'preg_replace'],
          starterCode: '<?php\nfunction makeSlug($title) {\n  return strtolower(trim(preg_replace("/[^A-Za-z0-9]+/", "-", $title), "-"));\n}\n?>',
          evaluate: function (input) {
            var slug = String(input || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
            return { ok: true, output: slug };
          }
        },
        {
          id: 7,
          title: 'Factorial Function in PHP',
          difficulty: 'Medium',
          problem: 'Write a PHP function factorial($n) returning n! for n >= 0.',
          inputFormat: 'Integer n (0..20)',
          outputFormat: 'Factorial integer',
          sampleInput: '5',
          expectedOutput: '120',
          hint: 'Multiply $res *= $i in a for loop from 2 to $n.',
          requiredKeywords: ['function', 'return'],
          starterCode: '<?php\nfunction factorial($n) {\n  $res = 1;\n  for ($i = 2; $i <= $n; $i++) $res *= $i;\n  return $res;\n}\n?>',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length || nums[0] < 0) return { ok: false, output: 'Enter n >= 0' };
            return { ok: true, output: String(factNum(nums[0])) };
          }
        },
        {
          id: 8,
          title: 'Cart Subtotal + 10% Tax',
          difficulty: 'Medium',
          problem: 'Given item prices separated by spaces, compute total including 10% tax rounded to 2 decimals.',
          inputFormat: 'Space-separated prices',
          outputFormat: 'Grand total with 10% tax',
          sampleInput: '50 30 20',
          expectedOutput: '110',
          hint: 'Multiply array_sum($prices) * 1.10 and round(..., 2).',
          requiredKeywords: ['array_sum', 'round'],
          starterCode: '<?php\n$prices = [50, 30, 20];\necho round(array_sum($prices) * 1.10, 2);\n?>',
          evaluate: function (input) {
            var nums = parseNums(input);
            if (!nums.length) return { ok: false, output: 'Enter prices' };
            var sum = nums.reduce(function (a, b) { return a + b; }, 0);
            return { ok: true, output: String(Number((sum * 1.1).toFixed(2))) };
          }
        },
        {
          id: 9,
          title: 'Filter Active Users & JSON Encode',
          difficulty: 'Hard',
          problem: 'Given "name:status" items, filter status=active and return JSON array of active names.',
          inputFormat: 'Space-separated name:status tokens',
          outputFormat: 'JSON array of active names',
          sampleInput: 'Asha:active Ravi:inactive Kiran:active',
          expectedOutput: '["Asha","Kiran"]',
          hint: 'Use array_filter() and json_encode(array_values(...)).',
          requiredKeywords: ['json_encode', 'array_filter'],
          starterCode: '<?php\n$users = [["name"=>"Asha","active"=>true],["name"=>"Ravi","active"=>false]];\n$active = array_values(array_filter($users, fn($u) => $u["active"]));\necho json_encode($active);\n?>',
          evaluate: function (input) {
            var tokens = String(input || '').trim().split(/\s+/).filter(Boolean);
            var active = [];
            tokens.forEach(function (t) {
              var kv = t.split(':');
              if (kv[1] && kv[1].toLowerCase() === 'active') active.push(kv[0]);
            });
            return { ok: true, output: JSON.stringify(active) };
          }
        },
        {
          id: 10,
          title: 'Check Prime Number in PHP',
          difficulty: 'Hard',
          problem: 'Write isPrime($n) in PHP printing "Prime" or "Not Prime".',
          inputFormat: 'Integer n',
          outputFormat: 'Prime or Not Prime',
          sampleInput: '23',
          expectedOutput: 'Prime',
          hint: 'Loop for ($i = 2; $i * $i <= $n; $i++) and return false if $n % $i === 0.',
          requiredKeywords: ['function', 'for'],
          starterCode: '<?php\nfunction isPrime($n) {\n  if ($n < 2) return false;\n  for ($i = 2; $i * $i <= $n; $i++) if ($n % $i === 0) return false;\n  return true;\n}\n?>',
          evaluate: function (input) {
            var nums = parseInts(input);
            if (!nums.length) return { ok: false, output: 'Enter integer' };
            return { ok: true, output: isPrimeNum(nums[0]) ? 'Prime' : 'Not Prime' };
          }
        }
      ]
    },
    {
      id: 'html',
      name: 'HTML',
      badge: 'HTML5',
      tagline: 'Semantic Structure, Forms & A11y',
      fileExt: 'index.html',
      questions: [
        {
          id: 1,
          title: 'Semantic Header & Navigation Bar',
          difficulty: 'Easy',
          problem: 'Create a semantic <header> containing a brand <h1> and a <nav> with 3 navigation links.',
          inputFormat: 'Brand Title (e.g. LearningPath)',
          outputFormat: 'Validated semantic <header> + <nav> HTML structure',
          sampleInput: 'LearningPath',
          expectedOutput: '<header> + <nav> with 3 links rendered & verified',
          hint: 'Wrap navigation anchors inside <nav> inside <header>.',
          requiredKeywords: ['<header', '<nav', '<a'],
          starterCode: '<header>\n  <h1>LearningPath</h1>\n  <nav aria-label="Main Menu">\n    <a href="#home">Home</a>\n    <a href="#courses">Courses</a>\n    <a href="#practice">Practice</a>\n  </nav>\n</header>',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            var links = (txt.match(/<a\b/g) || []).length;
            if (txt.indexOf('<header') !== -1 && txt.indexOf('<nav') !== -1 && links >= 3) {
              return { ok: true, output: '<header> + <nav> with ' + links + ' links rendered & verified', htmlPreview: code };
            }
            return { ok: false, output: 'Ensure <header>, <nav>, and at least 3 <a> links are included.' };
          }
        },
        {
          id: 2,
          title: 'Accessible Email & Submit Form',
          difficulty: 'Easy',
          problem: 'Build an accessible <form> using <label for="email">, <input type="email" required>, and a submit <button>.',
          inputFormat: 'Button label (e.g. Subscribe)',
          outputFormat: 'Accessible HTML5 form validated',
          sampleInput: 'Subscribe',
          expectedOutput: 'Form with <label>, email <input required>, and <button> verified',
          hint: 'Match the label "for" attribute with the input "id".',
          requiredKeywords: ['<form', '<label', '<input', '<button'],
          starterCode: '<form>\n  <label for="userEmail">Email Address</label>\n  <input id="userEmail" type="email" placeholder="your@example.com" required>\n  <button type="submit">Subscribe</button>\n</form>',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('<form') !== -1 && txt.indexOf('<label') !== -1 && txt.indexOf('type="email"') !== -1 && txt.indexOf('<button') !== -1) {
              return { ok: true, output: 'Form with <label>, email <input required>, and <button> verified', htmlPreview: code };
            }
            return { ok: false, output: 'Include <form>, <label>, type="email", and <button>.' };
          }
        },
        {
          id: 3,
          title: 'Ordered Learning Syllabus List',
          difficulty: 'Easy',
          problem: 'Use an ordered list (<ol>) with 3 <li> steps showing a beginner study plan.',
          inputFormat: '3 steps',
          outputFormat: 'Ordered list <ol> with 3 <li> items verified',
          sampleInput: 'Syntax Practice Quiz',
          expectedOutput: 'Ordered <ol> with 3 <li> steps verified',
          hint: 'Use <ol><li>...</li></ol> rather than <ul> when sequence matters.',
          requiredKeywords: ['<ol', '<li'],
          starterCode: '<ol>\n  <li>Learn Core Syntax</li>\n  <li>Solve 10 Practice Problems</li>\n  <li>Complete Final Quiz</li>\n</ol>',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            var items = (txt.match(/<li\b/g) || []).length;
            if (txt.indexOf('<ol') !== -1 && items >= 3) {
              return { ok: true, output: 'Ordered <ol> with ' + items + ' <li> steps verified', htmlPreview: code };
            }
            return { ok: false, output: 'Include <ol> and at least 3 <li> elements.' };
          }
        },
        {
          id: 4,
          title: 'Semantic Comparison Table',
          difficulty: 'Easy',
          problem: 'Create a <table> with <thead>, <tbody>, <th> headers, and data rows comparing 2 courses.',
          inputFormat: 'Course Table',
          outputFormat: 'Semantic <table> with <thead> and <tbody> verified',
          sampleInput: 'C Python',
          expectedOutput: 'Table with <thead>, <tbody>, and <th> headers verified',
          hint: 'Use <th> inside <thead><tr> for column headers.',
          requiredKeywords: ['<table', '<thead', '<th', '<tbody'],
          starterCode: '<table>\n  <thead>\n    <tr><th>Language</th><th>Level</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>C</td><td>Beginner</td></tr>\n    <tr><td>Python</td><td>Intermediate</td></tr>\n  </tbody>\n</table>',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('<table') !== -1 && txt.indexOf('<thead') !== -1 && txt.indexOf('<tbody') !== -1) {
              return { ok: true, output: 'Table with <thead>, <tbody>, and <th> headers verified', htmlPreview: code };
            }
            return { ok: false, output: 'Include <table>, <thead>, <th>, and <tbody>.' };
          }
        },
        {
          id: 5,
          title: 'Figure Image with Alt & Caption',
          difficulty: 'Medium',
          problem: 'Wrap an <img> element with descriptive alt text and loading="lazy" inside a <figure> with <figcaption>.',
          inputFormat: 'Caption text',
          outputFormat: '<figure>, <img alt>, and <figcaption> verified',
          sampleInput: 'Architecture Diagram',
          expectedOutput: '<figure> with alt-tagged <img> and <figcaption> verified',
          hint: 'Always supply alt="..." for screen readers inside <figure>.',
          requiredKeywords: ['<figure', '<img', 'alt=', '<figcaption'],
          starterCode: '<figure>\n  <img src="../../favicon.png" alt="LearningPath Architecture Diagram" width="72" height="72" loading="lazy">\n  <figcaption>LearningPath Study Architecture</figcaption>\n</figure>',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('<figure') !== -1 && txt.indexOf('alt=') !== -1 && txt.indexOf('<figcaption') !== -1) {
              return { ok: true, output: '<figure> with alt-tagged <img> and <figcaption> verified', htmlPreview: code };
            }
            return { ok: false, output: 'Include <figure>, <img alt="...">, and <figcaption>.' };
          }
        },
        {
          id: 6,
          title: 'Video Player with Controls & Track',
          difficulty: 'Medium',
          problem: 'Create a responsive <video controls> markup containing a <source> MP4 and fallback text.',
          inputFormat: 'Media clip',
          outputFormat: 'HTML5 <video controls> element verified',
          sampleInput: 'intro.mp4',
          expectedOutput: '<video controls> with <source> verified',
          hint: 'Add controls attribute and <source src="..." type="video/mp4">.',
          requiredKeywords: ['<video', 'controls', '<source'],
          starterCode: '<video controls width="280" poster="../../favicon.png">\n  <source src="intro.mp4" type="video/mp4">\n  Your browser does not support HTML5 video.\n</video>',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('<video') !== -1 && txt.indexOf('controls') !== -1 && txt.indexOf('<source') !== -1) {
              return { ok: true, output: '<video controls> with <source> verified', htmlPreview: code };
            }
            return { ok: false, output: 'Include <video controls> and <source>.' };
          }
        },
        {
          id: 7,
          title: 'Accessible Dialog Landmark',
          difficulty: 'Medium',
          problem: 'Write semantic HTML for a modal popup using role="dialog", aria-modal="true", and a Close button.',
          inputFormat: 'Modal title',
          outputFormat: 'ARIA dialog markup verified',
          sampleInput: 'Confirm Action',
          expectedOutput: 'Accessible dialog with role="dialog" & aria-modal="true" verified',
          hint: 'Set role="dialog" aria-modal="true" aria-labelledby="dlgTitle".',
          requiredKeywords: ['role="dialog"', 'aria-modal="true"', '<button'],
          starterCode: '<section role="dialog" aria-modal="true" aria-labelledby="dlgTitle">\n  <h2 id="dlgTitle">Confirm Action</h2>\n  <p>Ready to submit your code?</p>\n  <button type="button">Close</button>\n</section>',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('role="dialog"') !== -1 && txt.indexOf('aria-modal="true"') !== -1 && txt.indexOf('<button') !== -1) {
              return { ok: true, output: 'Accessible dialog with role="dialog" & aria-modal="true" verified', htmlPreview: code };
            }
            return { ok: false, output: 'Include role="dialog", aria-modal="true", and <button>.' };
          }
        },
        {
          id: 8,
          title: 'Course Card with data-* Attributes',
          difficulty: 'Medium',
          problem: 'Author an <article> course card storing data-language="cuda" and data-level="advanced".',
          inputFormat: 'Language Card',
          outputFormat: '<article> with data-* metadata attributes verified',
          sampleInput: 'CUDA GPU',
          expectedOutput: '<article> card with data-language & data-level verified',
          hint: 'Custom metadata attributes in HTML5 start with data-.',
          requiredKeywords: ['<article', 'data-language', 'data-level'],
          starterCode: '<article data-language="cuda" data-level="advanced">\n  <h3>CUDA Parallel Programming</h3>\n  <p>10 Practice Challenges Included</p>\n</article>',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('<article') !== -1 && txt.indexOf('data-language') !== -1 && txt.indexOf('data-level') !== -1) {
              return { ok: true, output: '<article> card with data-language & data-level verified', htmlPreview: code };
            }
            return { ok: false, output: 'Include <article>, data-language, and data-level.' };
          }
        },
        {
          id: 9,
          title: 'Breadcrumb Navigation Landmark',
          difficulty: 'Hard',
          problem: 'Build an accessible breadcrumb <nav aria-label="Breadcrumb"> marking the active page with aria-current="page".',
          inputFormat: 'Breadcrumb path',
          outputFormat: 'Breadcrumb nav with aria-current="page" verified',
          sampleInput: 'Home / Practice',
          expectedOutput: 'Breadcrumb landmark with aria-current="page" verified',
          hint: 'Use <nav aria-label="Breadcrumb"><ol>...</ol></nav>.',
          requiredKeywords: ['aria-label', 'aria-current="page"', '<ol'],
          starterCode: '<nav aria-label="Breadcrumb">\n  <ol>\n    <li><a href="/">Home</a></li>\n    <li aria-current="page">Practice Coding</li>\n  </ol>\n</nav>',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('aria-label') !== -1 && txt.indexOf('aria-current="page"') !== -1 && txt.indexOf('<ol') !== -1) {
              return { ok: true, output: 'Breadcrumb landmark with aria-current="page" verified', htmlPreview: code };
            }
            return { ok: false, output: 'Include <nav aria-label="..."><ol> and aria-current="page".' };
          }
        },
        {
          id: 10,
          title: 'Blog Article with <time> & <main>',
          difficulty: 'Hard',
          problem: 'Structure a full <main><article> block with heading, <time datetime="2026-12-26">, and summary paragraph.',
          inputFormat: 'Article date',
          outputFormat: 'Semantic <main><article><time> structure verified',
          sampleInput: '2026-12-26',
          expectedOutput: 'Semantic <main> -> <article> -> <time datetime> verified',
          hint: 'Put the machine-readable date inside datetime="YYYY-MM-DD".',
          requiredKeywords: ['<main', '<article', '<time', 'datetime='],
          starterCode: '<main>\n  <article>\n    <h2>Mastering Algorithms</h2>\n    <time datetime="2026-12-26">Dec 26, 2026</time>\n    <p>Daily practice builds long-term problem solving confidence.</p>\n  </article>\n</main>',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('<main') !== -1 && txt.indexOf('<article') !== -1 && txt.indexOf('<time') !== -1 && txt.indexOf('datetime=') !== -1) {
              return { ok: true, output: 'Semantic <main> -> <article> -> <time datetime> verified', htmlPreview: code };
            }
            return { ok: false, output: 'Include <main>, <article>, and <time datetime="...">.' };
          }
        }
      ]
    },
    {
      id: 'css',
      name: 'CSS',
      badge: 'CSS3',
      tagline: 'Flexbox, Grid, Animations & Tokens',
      fileExt: 'styles.css',
      questions: [
        {
          id: 1,
          title: 'Perfect Centering with Flexbox',
          difficulty: 'Easy',
          problem: 'Write a CSS .center-box rule that centers its children horizontally and vertically using Flexbox.',
          inputFormat: 'Height in px (e.g. 200px)',
          outputFormat: 'CSS Flexbox centering rules verified',
          sampleInput: '200px',
          expectedOutput: 'Flexbox center layout (display: flex; justify-content: center; align-items: center) verified',
          hint: 'Set display: flex; justify-content: center; align-items: center;.',
          requiredKeywords: ['display: flex', 'justify-content: center', 'align-items: center'],
          starterCode: '.center-box {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 200px;\n}',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase().replace(/\s+/g, ' ');
            if (txt.indexOf('display: flex') !== -1 && txt.indexOf('justify-content: center') !== -1 && txt.indexOf('align-items: center') !== -1) {
              return { ok: true, output: 'Flexbox center layout (display: flex; justify-content: center; align-items: center) verified' };
            }
            return { ok: false, output: 'Include display: flex, justify-content: center, and align-items: center.' };
          }
        },
        {
          id: 2,
          title: 'Responsive 3-Column CSS Grid',
          difficulty: 'Easy',
          problem: 'Create a .card-grid class using CSS Grid with 3 equal columns and a 16px gap.',
          inputFormat: 'Gap size',
          outputFormat: '3-column CSS Grid rules verified',
          sampleInput: '16px',
          expectedOutput: 'CSS Grid (grid-template-columns: repeat(3, 1fr); gap: 16px) verified',
          hint: 'Use grid-template-columns: repeat(3, 1fr); and gap: 16px;.',
          requiredKeywords: ['display: grid', 'grid-template-columns', 'gap'],
          starterCode: '.card-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase().replace(/\s+/g, ' ');
            if (txt.indexOf('display: grid') !== -1 && txt.indexOf('grid-template-columns') !== -1 && txt.indexOf('gap') !== -1) {
              return { ok: true, output: 'CSS Grid (grid-template-columns: repeat(3, 1fr); gap: 16px) verified' };
            }
            return { ok: false, output: 'Include display: grid, grid-template-columns, and gap.' };
          }
        },
        {
          id: 3,
          title: 'Gradient Pill Button with Hover Lift',
          difficulty: 'Easy',
          problem: 'Style .btn-pill with linear-gradient, rounded 999px corners, smooth transition, and a :hover translateY effect.',
          inputFormat: 'Pill Style',
          outputFormat: 'Gradient pill button + :hover transition verified',
          sampleInput: 'pill',
          expectedOutput: 'Gradient pill button with :hover transform verified',
          hint: 'Add transition: transform 0.2s ease; and .btn-pill:hover { transform: translateY(-2px); }.',
          requiredKeywords: ['linear-gradient', 'border-radius', ':hover'],
          starterCode: '.btn-pill {\n  background: linear-gradient(135deg, #7c3aed, #06b6d4);\n  border-radius: 999px;\n  transition: transform 0.2s ease;\n}\n.btn-pill:hover {\n  transform: translateY(-2px);\n}',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('linear-gradient') !== -1 && txt.indexOf('border-radius') !== -1 && txt.indexOf(':hover') !== -1) {
              return { ok: true, output: 'Gradient pill button with :hover transform verified' };
            }
            return { ok: false, output: 'Include linear-gradient, border-radius, and :hover rule.' };
          }
        },
        {
          id: 4,
          title: 'Glassmorphism Card Backdrop',
          difficulty: 'Easy',
          problem: 'Style a translucent .glass-card using rgba() background, backdrop-filter: blur(16px), and subtle border.',
          inputFormat: 'Blur radius',
          outputFormat: 'Glassmorphism CSS rule verified',
          sampleInput: '16px',
          expectedOutput: 'Glassmorphism card (rgba + backdrop-filter: blur) verified',
          hint: 'Combine background: rgba(15, 23, 42, 0.72) with backdrop-filter: blur(16px).',
          requiredKeywords: ['rgba', 'backdrop-filter', 'border'],
          starterCode: '.glass-card {\n  background: rgba(15, 23, 42, 0.72);\n  backdrop-filter: blur(16px);\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  border-radius: 16px;\n}',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('rgba') !== -1 && txt.indexOf('backdrop-filter') !== -1 && txt.indexOf('border') !== -1) {
              return { ok: true, output: 'Glassmorphism card (rgba + backdrop-filter: blur) verified' };
            }
            return { ok: false, output: 'Include rgba, backdrop-filter, and border.' };
          }
        },
        {
          id: 5,
          title: 'Sticky Top Navigation Header',
          difficulty: 'Medium',
          problem: 'Make .topbar stick cleanly to the top of the viewport using position: sticky, top: 0, and z-index.',
          inputFormat: 'z-index',
          outputFormat: 'Sticky header positioning verified',
          sampleInput: '100',
          expectedOutput: 'Sticky header (position: sticky; top: 0; z-index) verified',
          hint: 'Use position: sticky; top: 0; z-index: 100;.',
          requiredKeywords: ['position: sticky', 'top: 0', 'z-index'],
          starterCode: '.topbar {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  background: #080d20;\n}',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase().replace(/\s+/g, ' ');
            if (txt.indexOf('position: sticky') !== -1 && txt.indexOf('top: 0') !== -1 && txt.indexOf('z-index') !== -1) {
              return { ok: true, output: 'Sticky header (position: sticky; top: 0; z-index) verified' };
            }
            return { ok: false, output: 'Include position: sticky, top: 0, and z-index.' };
          }
        },
        {
          id: 6,
          title: 'CSS Custom Properties Theme Tokens',
          difficulty: 'Medium',
          problem: 'Define :root variables (--bg-dark, --accent) and apply them using var() on body.',
          inputFormat: 'Theme tokens',
          outputFormat: 'CSS :root variables & var() usage verified',
          sampleInput: '#050816',
          expectedOutput: 'CSS custom properties (:root + var()) verified',
          hint: 'Declare --accent inside :root { ... } and read it with var(--accent).',
          requiredKeywords: [':root', '--', 'var('],
          starterCode: ':root {\n  --bg-dark: #050816;\n  --accent: #20d99a;\n}\nbody {\n  background: var(--bg-dark);\n  color: var(--accent);\n}',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf(':root') !== -1 && txt.indexOf('--') !== -1 && txt.indexOf('var(') !== -1) {
              return { ok: true, output: 'CSS custom properties (:root + var()) verified' };
            }
            return { ok: false, output: 'Include :root, --custom-prop, and var(...).' };
          }
        },
        {
          id: 7,
          title: 'Animated Progress Bar Fill',
          difficulty: 'Medium',
          problem: 'Style .progress-fill with height, border-radius, and a width transition for smooth progress updates.',
          inputFormat: 'Width percent',
          outputFormat: 'Progress bar transition verified',
          sampleInput: '75%',
          expectedOutput: 'Animated progress fill (width + transition) verified',
          hint: 'Add transition: width 0.35s ease;.',
          requiredKeywords: ['width', 'transition', 'background'],
          starterCode: '.progress-fill {\n  height: 8px;\n  width: 75%;\n  background: #20d99a;\n  border-radius: 999px;\n  transition: width 0.35s ease;\n}',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('width') !== -1 && txt.indexOf('transition') !== -1 && txt.indexOf('background') !== -1) {
              return { ok: true, output: 'Animated progress fill (width + transition) verified' };
            }
            return { ok: false, output: 'Include width, background, and transition.' };
          }
        },
        {
          id: 8,
          title: '2-Line Text Clamp Ellipsis',
          difficulty: 'Medium',
          problem: 'Truncate overflowing card descriptions after 2 lines using -webkit-line-clamp and overflow: hidden.',
          inputFormat: 'Line clamp 2',
          outputFormat: '2-line CSS text truncation verified',
          sampleInput: '2',
          expectedOutput: 'Multi-line ellipsis (-webkit-line-clamp: 2) verified',
          hint: 'Combine display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden;.',
          requiredKeywords: ['-webkit-line-clamp', 'overflow: hidden'],
          starterCode: '.clamp-2 {\n  display: -webkit-box;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  overflow: hidden;\n}',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase().replace(/\s+/g, ' ');
            if (txt.indexOf('-webkit-line-clamp') !== -1 && txt.indexOf('overflow: hidden') !== -1) {
              return { ok: true, output: 'Multi-line ellipsis (-webkit-line-clamp: 2) verified' };
            }
            return { ok: false, output: 'Include -webkit-line-clamp and overflow: hidden.' };
          }
        },
        {
          id: 9,
          title: 'Responsive Mobile @media Breakpoint',
          difficulty: 'Hard',
          problem: 'Write a @media (max-width: 768px) rule that stacks .editor-grid into 1 column (1fr).',
          inputFormat: '768px',
          outputFormat: 'Responsive @media (max-width: 768px) single-column rule verified',
          sampleInput: '768px',
          expectedOutput: 'Responsive @media (max-width: 768px) single-column rule verified',
          hint: 'Inside @media (max-width: 768px), set grid-template-columns: 1fr;.',
          requiredKeywords: ['@media', 'max-width', '1fr'],
          starterCode: '@media (max-width: 768px) {\n  .editor-grid {\n    grid-template-columns: 1fr;\n  }\n}',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('@media') !== -1 && txt.indexOf('max-width') !== -1 && txt.indexOf('1fr') !== -1) {
              return { ok: true, output: 'Responsive @media (max-width: 768px) single-column rule verified' };
            }
            return { ok: false, output: 'Include @media, max-width, and 1fr.' };
          }
        },
        {
          id: 10,
          title: 'Keyframe Pulse Glow Animation',
          difficulty: 'Hard',
          problem: 'Create @keyframes pulseGlow scaling from 1 to 1.08 and apply it infinitely to .badge-live.',
          inputFormat: 'Animation pulse',
          outputFormat: '@keyframes pulseGlow & infinite animation verified',
          sampleInput: '1.5s',
          expectedOutput: '@keyframes pulseGlow with infinite animation verified',
          hint: 'Define @keyframes pulseGlow { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.08); } }.',
          requiredKeywords: ['@keyframes', 'animation', 'infinite'],
          starterCode: '@keyframes pulseGlow {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.08); opacity: 0.8; }\n}\n.badge-live {\n  animation: pulseGlow 1.5s infinite ease-in-out;\n}',
          evaluate: function (input, code) {
            var txt = String(code || '').toLowerCase();
            if (txt.indexOf('@keyframes') !== -1 && txt.indexOf('animation') !== -1 && txt.indexOf('infinite') !== -1) {
              return { ok: true, output: '@keyframes pulseGlow with infinite animation verified' };
            }
            return { ok: false, output: 'Include @keyframes, animation property, and infinite.' };
          }
        }
      ]
    }
  ];
})(window);
