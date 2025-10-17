// import { MissionUtils } from "@woowacourse/mission-utils";

export function calculate(nums) {
    let total = 0;

    for (let num of nums) {
        total += num;
    }
    
    return total;
}