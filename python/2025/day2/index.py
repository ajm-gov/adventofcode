def is_exact_double(s: str) -> bool:
    n = len(s)
    if n % 2 != 0:
        return False
    half = n // 2
    return s[:half] == s[half:]


def is_repeated_at_least_twice(s: str) -> bool:
    n = len(s)
    for L in range(1, n // 2 + 1):
        if n % L == 0:
            sub = s[:L]
            times = n // L
            if times >= 2 and sub * times == s:
                return True
    return False


def main():
    sum_exact = 0
    sum_atleast = 0

    with open('input.txt', 'r') as f:
        ranges = f.read().strip().split(",")

    for r in ranges:
        start_str, end_str = r.split("-")
        start = int(start_str)
        end = int(end_str)

        for num in range(start, end + 1):
            s = str(num)

            # Only digits; no leading zero cases appear in puzzle input
            if is_exact_double(s):
                sum_exact += num

            if is_repeated_at_least_twice(s):
                sum_atleast += num

    print("Sum of EXACT double-repeat IDs:", sum_exact)
    print("Sum of ANY repeat >=2 IDs:", sum_atleast)


if __name__ == "__main__":
    main()
