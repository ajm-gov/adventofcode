def main():
    with open('input.txt', 'r') as f:
        lines = f.read().splitlines()

    safe_position = 50
    zero_hits_counter = 0
    total_zero_passthrough_counter = 0

    for line in lines:
        direction = line[0]
        steps = int(line[1:])

        # ----- Part 1 -----
        final_position = (safe_position + (-steps if direction == "L" else steps)) % 100

        if final_position == 0:
            zero_hits_counter += 1

        # ----- Part 2 -----
        for _ in range(steps):
            safe_position = (safe_position + (-1 if direction == "L" else 1)) % 100
            if safe_position == 0:
                total_zero_passthrough_counter += 1

    print("Passcode part 1:", zero_hits_counter)
    print("Passcode part 2:", total_zero_passthrough_counter)

main()