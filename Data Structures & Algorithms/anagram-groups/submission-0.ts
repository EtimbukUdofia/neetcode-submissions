class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        // sorting version
        const anagramGroups = new Map<string, string[]>();

        for (const str of strs){
            const sortedKey = str.split("").sort().join("");

            if (!anagramGroups.has(sortedKey)){
                anagramGroups.set(sortedKey, []);
            }

            anagramGroups.get(sortedKey).push(str);
        }

        return Array.from(anagramGroups.values());
    }
}
