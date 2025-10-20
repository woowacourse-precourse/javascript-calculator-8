class StringAddCalculator {
    static add(text) {
        // 1번 기능: 빈 문자열("") 또는 null 입력 시 0 반환
        if (text === null || text === undefined || text.length === 0) {
            return 0;
        }

        // 2번, 3번 기능
        const numbers = text.split(/[,:]/); // 쉼표(,) 또는 콜론(:)을 기준으로 구분
        let calculationText = text;
       // 5번, 6번 기능 구현 시작
        const customMatch = calculationText.match(CUSTOM_DELIMITER_REGEX);
        
        if (customMatch) {
            const customDelimiter = customMatch[1]; 
            delimiters = `[,:|${customDelimiter.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}]`;
            calculationText = calculationText.replace(CUSTOM_DELIMITER_REGEX, '');
        }
        
        // 2, 3번 기능: 쉼표(,), 콜론(:), 그리고 커스텀 구분자를 포함하여 분리
        const numbers = calculationText.split(new RegExp(delimiters));
        let sum = 0;
        for (const numberString of numbers) {
            const trimmedString = numberString.trim();
            if (trimmedString === "") continue;

            const number = parseInt(trimmedString, 10);
            // 8번 기능(에러)
            if (isNaN(number)) {
                throw new Error("[ERROR] 숫자만 입력할 수 있습니다.");
            }
            //7번 기능(에러)
            if (number < 0) {
                throw new Error("[ERROR] 음수는 입력할 수 없습니다.");
            }
            sum += number;
        }

        return sum;
    }
}

export default StringAddCalculator;