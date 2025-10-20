class StringAddCalculator {
    static add(text) {
        // 1번 기능: 빈 문자열("") 또는 null 입력 시 0 반환
        if (text === null || text === undefined || text.length === 0) {
            return 0;
        }

        // 2번, 3번 기능
        const numbers = text.split(/[,:]/); // 쉼표(,) 또는 콜론(:)을 기준으로 구분

        let sum = 0;
        for (const numberString of numbers) {
            const number = parseInt(numberString.trim(), 10);
            // 주의: parseInt 결과가 NaN(Not a Number)인 경우는
            // 8번 기능(숫자가 아닌 값 예외 처리)에서 처리해야 한다.
            // 일단은 단순 덧셈
            if (!isNaN(number)) {
                sum += number;
            }
        }

        return sum;
    }
}

export default StringAddCalculator;