class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const arrange = (str:string): string => {
            return str.split("").sort().join("");
        }

        return arrange(s) === arrange(t);
    }
}
