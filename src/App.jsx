import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className={darkMode ? "container dark" : "container light"}>
      <header>
        <h1>OOP PRINCIPLES</h1>
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      <div className={`tabs-container ${loaded ? "fade-in" : ""}`}>

        {/* Encapsulation */}
        <div className="tab">
          <div className="tab-header">
            <span className="icon">🔒</span>
            <h2>Encapsulation</h2>
          </div>
          <p>
            Encapsulation wraps data and methods inside a class and restricts
            direct access to internal details. It protects object integrity.
          </p>
          <h3>Python Example:</h3>
          <pre>
            <code>{`class Person:
    def __init__(self, name, age):
        self.__age = age
        self.name = name

    def get_age(self):
        return self.__age

person = Person("Alice", 25)
print(person.get_age())`}
            </code>
          </pre>
        </div>

        {/* Abstraction */}
        <div className="tab">
          <div className="tab-header">
            <span className="icon">🎭</span>
            <h2>Abstraction</h2>
          </div>
          <p>
            Abstraction hides implementation details and shows only essential
            features, focusing on what an object does instead of how it works.
          </p>
          <h3>Python Example:</h3>
          <pre>
            <code>{`from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Circle(Shape):
    def area(self):
        return 3.14 * 5 * 5

circle = Circle()
print(circle.area())`}
            </code>
          </pre>
        </div>

        {/* Inheritance */}
        <div className="tab">
          <div className="tab-header">
            <span className="icon">🧬</span>
            <h2>Inheritance</h2>
          </div>
          <p>
            Inheritance allows a class to inherit properties and methods from
            another class, promoting code reuse and logical hierarchy.
          </p>
          <h3>Python Example:</h3>
          <pre>
            <code>{`class Animal:
    def speak(self):
        print("Animal speaks")

class Dog(Animal):
    def speak(self):
        print("Dog barks")

dog = Dog()
dog.speak()`}
            </code>
          </pre>
        </div>

        {/* Polymorphism */}
        <div className="tab">
          <div className="tab-header">
            <span className="icon">🔄</span>
            <h2>Polymorphism</h2>
          </div>
          <p>
            Polymorphism allows different classes to use the same method name
            but perform different actions, improving flexibility.
          </p>
          <h3>Python Example:</h3>
          <pre>
            <code>{`class Bird:
    def sound(self):
        print("Chirp")

class Cat:
    def sound(self):
        print("Meow")

def make_sound(animal):
    animal.sound()

make_sound(Bird())
make_sound(Cat())`}
            </code>
          </pre>
        </div>

      </div>

      <footer>
        <p>Ilse Olivier</p>
      </footer>
    </div>
  );
}

export default App;
