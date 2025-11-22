import { SupportedLanguage, LanguageConfig } from './types';

export const LANGUAGE_CONFIGS: Record<SupportedLanguage, LanguageConfig> = {
  [SupportedLanguage.HTML]: {
    id: SupportedLanguage.HTML,
    name: 'HTML5 / JS / CSS',
    version: '5',
    defaultCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; background: #f0f0f0; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
    .card { background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); text-align: center; }
    h1 { color: #3b82f6; }
    button { background: #3b82f6; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; margin-top: 1rem; }
    button:hover { background: #2563eb; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello, CodeArt!</h1>
    <p>Click the button below to see magic.</p>
    <button onclick="alert('Welcome to CodeArt-Online!')">Click Me</button>
  </div>
</body>
</html>`,
    isWeb: true
  },
  [SupportedLanguage.PYTHON]: {
    id: SupportedLanguage.PYTHON,
    name: 'Python',
    version: '3.10.0',
    pistonRuntime: 'python',
    defaultCode: `def greet(name):
    return f"Hello, {name}! Welcome to CodeArt-Online."

# Calculate Fibonacci sequence
def fib(n):
    a, b = 0, 1
    for _ in range(n):
        print(a, end=' ')
        a, b = b, a + b
    print()

print(greet("Developer"))
print("Fibonacci sequence first 10:")
fib(10)
`,
    isWeb: false
  },
  [SupportedLanguage.JAVASCRIPT]: {
    id: SupportedLanguage.JAVASCRIPT,
    name: 'Node.js',
    version: '18.15.0',
    pistonRuntime: 'javascript',
    defaultCode: `console.log("Hello from Node.js environment!");

const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map(n => n * n);

console.log("Original:", numbers);
console.log("Squared:", squared);
`,
    isWeb: false
  },
  [SupportedLanguage.TYPESCRIPT]: {
    id: SupportedLanguage.TYPESCRIPT,
    name: 'TypeScript',
    version: '5.0.3',
    pistonRuntime: 'typescript',
    defaultCode: `interface User {
  id: number;
  name: string;
}

const user: User = {
  id: 1,
  name: "CodeArt User"
};

console.log(\`Hello \${user.name}, your ID is \${user.id}\`);
`,
    isWeb: false
  },
  [SupportedLanguage.JAVA]: {
    id: SupportedLanguage.JAVA,
    name: 'Java',
    version: '15.0.2',
    pistonRuntime: 'java',
    defaultCode: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World from Java!");
        
        for (int i = 1; i <= 5; i++) {
            System.out.println("Count: " + i);
        }
    }
}
`,
    isWeb: false
  },
  [SupportedLanguage.CPP]: {
    id: SupportedLanguage.CPP,
    name: 'C++',
    version: '10.2.0',
    pistonRuntime: 'cpp',
    defaultCode: `#include <iostream>
#include <vector>

int main() {
    std::cout << "Hello from C++!" << std::endl;
    
    std::vector<int> v = {10, 20, 30};
    for(int n : v) {
        std::cout << n << " ";
    }
    std::cout << std::endl;
    return 0;
}
`,
    isWeb: false
  },
  [SupportedLanguage.CSHARP]: {
    id: SupportedLanguage.CSHARP,
    name: 'C#',
    version: '6.12.0',
    pistonRuntime: 'csharp',
    defaultCode: `using System;

public class Program
{
    public static void Main()
    {
        Console.WriteLine("Hello World from C#");
        Console.WriteLine("Current Time: " + DateTime.Now);
    }
}
`,
    isWeb: false
  },
  [SupportedLanguage.GO]: {
    id: SupportedLanguage.GO,
    name: 'Go',
    version: '1.16.2',
    pistonRuntime: 'go',
    defaultCode: `package main

import "fmt"

func main() {
    fmt.Println("Hello, Go!")
    
    messages := []string{"Code", "Art", "Online"}
    for i, msg := range messages {
        fmt.Printf("%d: %s\\n", i, msg)
    }
}
`,
    isWeb: false
  },
  [SupportedLanguage.RUST]: {
    id: SupportedLanguage.RUST,
    name: 'Rust',
    version: '1.68.2',
    pistonRuntime: 'rust',
    defaultCode: `fn main() {
    println!("Hello, Rustacean!");
    
    let numbers = vec![1, 2, 3];
    let sum: i32 = numbers.iter().sum();
    
    println!("Sum of {:?} is {}", numbers, sum);
}
`,
    isWeb: false
  },
  [SupportedLanguage.PHP]: {
    id: SupportedLanguage.PHP,
    name: 'PHP',
    version: '8.2.3',
    pistonRuntime: 'php',
    defaultCode: `<?php
echo "Hello from PHP!\\n";
echo "Running on PHP version: " . phpversion();
?>
`,
    isWeb: false
  }
};
