def find_largest_joltage(s: str, n: int = 2) -> int:
    digits = [c for c in s if c.isdigit()]
    total = len(digits)

    if total < n:
        raise ValueError(f"Input has only {total} digits, need at least {n}")
    
    result = []
    start = 0

    for i in range(n):
        end = total - (n - 1  - i)

        best_digit = max(digits[start:end])

        best_index = digits.index(best_digit, start, end)

        result.append(best_digit)
        start = best_index + 1
    
    return int("".join(result))
   


def main():
    joltage_sum = 0
    joltage_sum_2 = 0

    with open('input.txt', 'r') as f:
        lines = f.read().splitlines()
    
    for line in lines:
        joltage_sum += find_largest_joltage(line)
        joltage_sum_2 += find_largest_joltage(line, 12)
    
    print(joltage_sum)
    print(joltage_sum_2)

main()
