// import { MissionUtils } from "@woowacourse/mission-utils";

export function parse(input) {
    let nums = [];

    if (!input) return [0];
    let seperator = new Set([",",":"]);
    let targetInput = input;
    
    if (input.startsWith("//")) {
        const [_, customSeperator, mainInput] = input.match(/^\/\/(.+)(?:\\n|\n)(.*)$/) || [];
        
        if (!customSeperator) throw new Error("[ERROR] 커스텀 구분자 등록 형식에 맞지 않습니다.");
        
        seperator.add(customSeperator);
        targetInput = mainInput;
    }

    let sbNums = "";
    let sbSeperator = "";
    let isSeperatorSection = false;

    for (let c of targetInput) {
        // 문자열의 문자가 숫자인 경우,
        if (c >= "0" && c <= "9") {
            if (!isSeperatorSection)
                sbNums += c;
            else {
                if (seperator.has(sbSeperator)) {
                    sbSeperator = "";
                    sbNums += c;
                    isSeperatorSection = false;
                } else {
                    throw new Error("[ERROR] 사용할 수 없는 구분자가 존재합니다.");
                }
            }
        }
        // 문자열의 문자가 숫자가 아닌 경우,
        else {
            if (!isSeperatorSection) {
                const num = Number(sbNums);
                nums.push(num);
                sbNums = "";

                isSeperatorSection = true;
                sbSeperator += c;
            } else
                sbSeperator += c;
        }
    }

    if (isSeperatorSection) {
        if (!seperator.has(sbSeperator))
            throw new Error("[ERROR] 사용할 수 없는 구분자가 존재합니다.");
    } else {
        if (sbNums) nums.push(Number(sbNums));
    }

    return nums;
}