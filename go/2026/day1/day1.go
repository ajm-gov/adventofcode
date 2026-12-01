package main

import (
	"bufio"
	"cmp"
	"fmt"
	"os"
	"slices"
	"strconv"
)

type numCount struct {
	num   int
	count int
}

func getTopThree(arr []int, top bool) []int {
	dict := make(map[int]int)
	for _, num := range arr {
		dict[num]++
	}

	entries := make([]numCount, 0, len(dict))
	for num, count := range dict {
		entries = append(entries, numCount{num: num, count: count})
	}

	// Sort ascending by count
	slices.SortFunc(entries, func(a, b numCount) int {
		if c := cmp.Compare(a.count, b.count); c != 0 {
			return c
		}
		return cmp.Compare(a.num, b.num)
	})

	limit := min(len(entries), 3)
	returnArr := make([]int, 0, limit)

	if top {
		// descending order to get top 3 occurences
		for i := len(entries) - 1; i >= len(entries)-limit; i-- {
			returnArr = append(returnArr, entries[i].num)
		}
	} else {
		// ascending order to get bottom 3 occurences
		for _, item := range entries[:limit] {
			returnArr = append(returnArr, item.num)
		}
	}

	return returnArr
}

func multiplyArrInts(nums []int) int {
	// This just splits out the ints in a slice and multiplies them together
	product := 1
	for _, num := range nums {
		product *= num
	}
	return product
}

func main() {
	// Working vars
	var inputArr []int

	// Open input
	f, _ := os.Open("input.txt")

	scanner := bufio.NewScanner(f)

	// loop over lines in file
	for scanner.Scan() {
		line := scanner.Text()
		num, _ := strconv.Atoi(line)
		inputArr = append(inputArr, num)
	}

	topThree := getTopThree(inputArr, true)
	bottomThree := getTopThree(inputArr, false)
	topThreeFinalAnswer := multiplyArrInts(topThree)
	bottomThreeFinalAnswer := multiplyArrInts(bottomThree)
	fmt.Println("Final answer part 1:", topThreeFinalAnswer)
	fmt.Println("Final answer part 2:", bottomThreeFinalAnswer)
}
