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
        if (!text || text === "") {
            return 0;
        }

        // 기본 구분자
        const defaultSeparator = /,|:/;

        // 숫자 추출 후 정수 배열로 변환
        const numbers = text
            .split(defaultSeparator)

            // .trim()으로 공백을 제거
            .map(number => parseInt(number.trim(), 10));

        // 예외 처리 호출
        this.#validateFormat(numbers);
        this.#validateNumbers(numbers);

        // 총합
        return numbers.reduce((sum, number) => sum + number, 0);
    }
}

export default StringAdditionCalculator;