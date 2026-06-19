# Exercise 2: E-commerce Platform Search Function

## 1. Understanding Asymptotic Notation

### What is Big O Notation?

Big O notation is used to measure the efficiency of an algorithm. It describes how the running time of an algorithm grows as the input size increases.

Instead of measuring actual execution time, Big O focuses on the growth rate, making it easier to compare different algorithms.

### Search Operation Scenarios

* **Best Case:** The target element is found immediately.
* **Average Case:** The target element is found after checking some of the elements.
* **Worst Case:** The target element is the last element or is not present in the list.

Big O notation is commonly used to analyze the worst-case performance of an algorithm.

---

## 4. Analysis

### Linear Search

Linear Search checks each element one by one until the target is found.

* Best Case: O(1)
* Average Case: O(n)
* Worst Case: O(n)

Linear Search works on both sorted and unsorted data.

### Binary Search

Binary Search repeatedly divides the sorted array into two halves until the target is found.

* Best Case: O(1)
* Average Case: O(log n)
* Worst Case: O(log n)

Binary Search requires the data to be sorted before searching.

### Comparison

Linear Search is simple to implement but becomes slower as the number of products increases.

Binary Search is much faster for large datasets because it reduces the search space by half in each step.

### Suitable Algorithm for an E-commerce Platform

Binary Search is more suitable for an e-commerce platform because it provides faster search performance for large product inventories.

Although the products must be sorted, the improved search speed makes Binary Search a better choice for handling large numbers of products and providing a better user experience.