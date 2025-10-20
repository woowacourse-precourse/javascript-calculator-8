declare module "@woowacourse/mission-utils" {
  export const Console: {
    readLineAsync(prompt?: string): Promise<string>;
    print(message: string): void;
  };
}
