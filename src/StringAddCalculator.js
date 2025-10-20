class StringAddCalculator {
    static add(text) {
        // 1번 기능: 빈 문자열("") 또는 null 입력 시 0 반환
        if (text === null || text === undefined || text.length === 0) {
            return 0;
        }

        // 2번 기능
        const numbers = text.split(','); // 쉼표(,)를 기준으로 분리

        let sum = 0;
        for (const numberString of numbers) {
            const number = parseInt(numberString.trim(), 10);
            sum += number;
        }

        return sum;
    }
}

export default StringAddCalculator;