class Solution {
    /**
     * @param {T[]} arr
     * @return {boolean}
     */
    hasDuplicate<T>(arr: T[]): boolean {
        const seen = new Set<T>();
        for (const item of arr){
            if (seen.has(item)) return true;
            seen.add(item)
        }
        return false;
    }
}
