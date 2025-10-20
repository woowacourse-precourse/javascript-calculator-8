class StringAdditionCalculator {

    //음수 확인
    static #validateNumbers(numbers) {
        const negativeNumbers = numbers.filter(number => number < 0);

        if (negativeNumbers.length > 0) {
            throw new Error(`[ERROR] 음수는 입력할 수 없습니다: ${negativeNumbers.join(", ")}`);
        }
    }

    // NaN(Not a Number) 확인
    static #validateFormat(numbers) {
        const isInvalid = numbers.some(num => isNaN(num));
        if (isInvalid) {
            throw new Error("[ERROR] 구분자와 양수로 구성된 문자열이 아닙니다");
        }
    }

    static add(text) {
        if (!text || text === "") return 0;

        let separator = /,|:/;
        let numberString = text;

        // 커스텀 구분자 처리: \n 또는 \\n 모두 허용
        const customSeparator =
            text.match(/^\/\/(.)\n(.*)$/) ||     // i) 실제 줄바꿈 문자(\n)가 문자열에 포함된 경우
            text.match(/^\/\/(.)\\n(.*)$/);      // ii) 문자열 안에 글자 그대로 (\n)이 포함된 경우

        if (customSeparator) {
            const customSP = customSeparator[1];
            numberString = customSeparator[2];
            separator = new RegExp(`[${customSP}]`);
        }

        const numbers = numberString
            .split(separator)
            .map(num => Number(num.trim()));

        this.#validateFormat(numbers);
        this.#validateNumbers(numbers);

        return numbers.reduce((sum, number) => sum + number, 0);
    }
}

export default StringAdditionCalculator;