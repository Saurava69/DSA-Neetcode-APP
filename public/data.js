// NeetCode 250 - 35 Day Challenge Data
// COMPLETE 250 problems distributed across 35 days
// ~8-10 problems per day, 6 revision days

const STUDY_PLAN = {
    getDayType: function(dayNumber, startDate) {
        if (!startDate) return this.staticDayTypes[dayNumber] || 'office';
        
        const start = new Date(startDate);
        const dayDate = new Date(start);
        dayDate.setDate(start.getDate() + dayNumber - 1);
        
        const dayOfWeek = dayDate.getDay();
        
        switch(dayOfWeek) {
            case 0: return 'revision';
            case 1: return 'wfh';
            case 2: return 'wfh';
            case 3: return 'office';
            case 4: return 'office';
            case 5: return 'office';
            case 6: return 'heavy';
            default: return 'office';
        }
    },
    
    getDateForDay: function(dayNumber, startDate) {
        if (!startDate) return null;
        const start = new Date(startDate);
        const dayDate = new Date(start);
        dayDate.setDate(start.getDate() + dayNumber - 1);
        return dayDate;
    },
    
    formatDate: function(date) {
        if (!date) return '';
        const options = { weekday: 'short', month: 'short', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    },
    
    staticDayTypes: {
        1: 'wfh', 2: 'wfh', 3: 'office', 4: 'office', 5: 'office', 6: 'heavy', 7: 'revision',
        8: 'wfh', 9: 'wfh', 10: 'office', 11: 'office', 12: 'office', 13: 'heavy', 14: 'revision',
        15: 'wfh', 16: 'wfh', 17: 'office', 18: 'office', 19: 'office', 20: 'heavy', 21: 'revision',
        22: 'wfh', 23: 'wfh', 24: 'office', 25: 'office', 26: 'office', 27: 'heavy', 28: 'revision',
        29: 'wfh', 30: 'wfh', 31: 'office', 32: 'office', 33: 'heavy', 34: 'heavy', 35: 'revision'
    },
    
    dayTypes: {
        1: 'wfh', 2: 'wfh', 3: 'office', 4: 'office', 5: 'office', 6: 'heavy', 7: 'revision',
        8: 'wfh', 9: 'wfh', 10: 'office', 11: 'office', 12: 'office', 13: 'heavy', 14: 'revision',
        15: 'wfh', 16: 'wfh', 17: 'office', 18: 'office', 19: 'office', 20: 'heavy', 21: 'revision',
        22: 'wfh', 23: 'wfh', 24: 'office', 25: 'office', 26: 'office', 27: 'heavy', 28: 'revision',
        29: 'wfh', 30: 'wfh', 31: 'office', 32: 'office', 33: 'heavy', 34: 'heavy', 35: 'revision'
    },

    timeAllocation: {
        wfh: { morning: { start: '07:00', end: '08:30', tasks: '2 problems' }, lunch: { start: '12:30', end: '13:00', tasks: 'Review 1 solution' }, evening: { start: '19:00', end: '22:00', tasks: '4-5 problems' }, target: '7-8 problems' },
        office: { evening: { start: '19:00', end: '22:00', tasks: '4-5 problems' }, target: '5 problems' },
        heavy: { morning: { start: '09:00', end: '12:00', tasks: '4-5 problems' }, afternoon: { start: '14:00', end: '16:00', tasks: '3-4 problems' }, evening: { start: '19:00', end: '21:00', tasks: '2-3 problems' }, target: '8-10 problems' },
        revision: { session: { start: '10:00', end: '14:00', tasks: 'Re-solve failed problems, mock interview' }, target: 'Consolidate learning' }
    }
};

const CATEGORIES = {
    'dp-1d': { name: '1D DP', color: '#6366f1' }, 'dp-2d': { name: '2D DP', color: '#d946ef' },
    'trees': { name: 'Trees', color: '#22c55e' }, 'graphs': { name: 'Graphs', color: '#3b82f6' },
    'backtracking': { name: 'Backtracking', color: '#f59e0b' }, 'trie': { name: 'Trie', color: '#eab308' },
    'linked-list': { name: 'Linked List', color: '#ec4899' }, 'heap': { name: 'Heap', color: '#f43f5e' },
    'sliding-window': { name: 'Sliding Window', color: '#14b8a6' }, 'stack': { name: 'Stack', color: '#06b6d4' },
    'binary-search': { name: 'Binary Search', color: '#0891b2' }, 'arrays': { name: 'Arrays', color: '#84cc16' },
    'two-pointer': { name: 'Two Pointer', color: '#65a30d' }, 'greedy': { name: 'Greedy', color: '#059669' },
    'intervals': { name: 'Intervals', color: '#7c3aed' }, 'math': { name: 'Math', color: '#c026d3' },
    'bit': { name: 'Bit Manipulation', color: '#db2777' }, 'revision': { name: 'Revision', color: '#9333ea' }
};

const PROBLEMS_BY_DAY = {
    // ========== WEEK 1: DP ==========
    1: { title: '1D DP Basics', category: 'dp-1d', focus: 'Linear DP patterns',
        problems: [
            { id: 1, name: 'Climbing Stairs', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/climbing-stairs/', pattern: 'Linear DP' },
            { id: 2, name: 'Min Cost Climbing Stairs', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/min-cost-climbing-stairs/', pattern: 'Linear DP' },
            { id: 3, name: 'N-th Tribonacci Number', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/n-th-tribonacci-number/', pattern: 'Linear DP' },
            { id: 4, name: 'House Robber', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/house-robber/', pattern: 'Linear DP' },
            { id: 5, name: 'House Robber II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/house-robber-ii/', pattern: 'Circular DP' },
            { id: 6, name: 'Longest Palindromic Substring', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/longest-palindromic-substring/', pattern: 'Expand' },
            { id: 7, name: 'Palindromic Substrings', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/palindromic-substrings/', pattern: 'DP' },
            { id: 8, name: 'Decode Ways', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/decode-ways/', pattern: 'Linear DP' }
        ]
    },
    2: { title: 'Coin & Knapsack DP', category: 'dp-1d', focus: 'Knapsack patterns',
        problems: [
            { id: 9, name: 'Coin Change', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/coin-change/', pattern: 'Unbounded Knapsack' },
            { id: 10, name: 'Maximum Product Subarray', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/maximum-product-subarray/', pattern: 'Kadane Variant' },
            { id: 11, name: 'Word Break', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/word-break/', pattern: 'Linear DP' },
            { id: 12, name: 'Longest Increasing Subsequence', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/longest-increasing-subsequence/', pattern: 'LIS' },
            { id: 13, name: 'Partition Equal Subset Sum', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/partition-equal-subset-sum/', pattern: '0/1 Knapsack' },
            { id: 14, name: 'Combination Sum IV', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/combination-sum-iv/', pattern: 'Counting DP' },
            { id: 15, name: 'Perfect Squares', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/perfect-squares/', pattern: 'Unbounded Knapsack' },
            { id: 16, name: 'Integer Break', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/integer-break/', pattern: 'Math DP' }
        ]
    },
    3: { title: 'Grid DP', category: 'dp-2d', focus: 'Grid path problems',
        problems: [
            { id: 17, name: 'Unique Paths', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/unique-paths/', pattern: 'Grid DP' },
            { id: 18, name: 'Unique Paths II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/unique-paths-ii/', pattern: 'Grid DP' },
            { id: 19, name: 'Minimum Path Sum', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/minimum-path-sum/', pattern: 'Grid DP' },
            { id: 20, name: 'Longest Common Subsequence', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/longest-common-subsequence/', pattern: '2D DP' },
            { id: 21, name: 'Last Stone Weight II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/last-stone-weight-ii/', pattern: '0/1 Knapsack' },
            { id: 22, name: 'Best Time to Buy And Sell Stock With Cooldown', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/', pattern: 'State Machine' }
        ]
    },
    4: { title: '2D DP Advanced', category: 'dp-2d', focus: '2D state transitions',
        problems: [
            { id: 23, name: 'Coin Change II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/coin-change-ii/', pattern: 'Unbounded Knapsack' },
            { id: 24, name: 'Target Sum', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/target-sum/', pattern: '0/1 Knapsack' },
            { id: 25, name: 'Interleaving String', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/interleaving-string/', pattern: '2D DP' },
            { id: 26, name: 'Stone Game', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/stone-game/', pattern: 'Game DP' },
            { id: 27, name: 'Stone Game II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/stone-game-ii/', pattern: 'Game DP' },
            { id: 28, name: 'Stone Game III', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/stone-game-iii/', pattern: 'Game DP' }
        ]
    },
    5: { title: 'Hard DP', category: 'dp-2d', focus: 'Hard DP patterns',
        problems: [
            { id: 29, name: 'Longest Increasing Path In a Matrix', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/longest-increasing-path-in-a-matrix/', pattern: 'DFS + Memo' },
            { id: 30, name: 'Distinct Subsequences', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/distinct-subsequences/', pattern: '2D DP' },
            { id: 31, name: 'Edit Distance', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/edit-distance/', pattern: '2D DP' },
            { id: 32, name: 'Burst Balloons', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/burst-balloons/', pattern: 'Interval DP' },
            { id: 33, name: 'Regular Expression Matching', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/regular-expression-matching/', pattern: '2D DP' }
        ]
    },
    6: { title: 'Greedy + DP Mix', category: 'greedy', focus: 'Greedy patterns',
        problems: [
            { id: 34, name: 'Maximum Subarray', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/maximum-subarray/', pattern: 'Kadane' },
            { id: 35, name: 'Maximum Sum Circular Subarray', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/maximum-sum-circular-subarray/', pattern: 'Kadane' },
            { id: 36, name: 'Longest Turbulent Subarray', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/longest-turbulent-subarray/', pattern: 'DP' },
            { id: 37, name: 'Jump Game', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/jump-game/', pattern: 'Greedy' },
            { id: 38, name: 'Jump Game II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/jump-game-ii/', pattern: 'Greedy' },
            { id: 39, name: 'Jump Game VII', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/jump-game-vii/', pattern: 'BFS/DP' },
            { id: 40, name: 'Gas Station', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/gas-station/', pattern: 'Greedy' },
            { id: 41, name: 'Hand of Straights', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/hand-of-straights/', pattern: 'Greedy' },
            { id: 42, name: 'Dota2 Senate', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/dota2-senate/', pattern: 'Greedy' },
            { id: 43, name: 'Merge Triplets to Form Target Triplet', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/merge-triplets-to-form-target-triplet/', pattern: 'Greedy' }
        ]
    },
    7: { title: 'REVISION 1 - DP + Greedy', category: 'revision', focus: 'Week 1 consolidation', problems: [], isRevision: true,
        revisionTasks: ['Re-solve 3-5 failed DP problems', 'Pattern summary: Linear DP, Knapsack, Grid DP, Kadane', 'Practice Greedy patterns', 'Mock: 2 DP + 1 Greedy']
    },

    // ========== WEEK 2: TREES ==========
    8: { title: 'Tree Basics', category: 'trees', focus: 'Traversals and basic properties',
        problems: [
            { id: 44, name: 'Binary Tree Inorder Traversal', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/binary-tree-inorder-traversal/', pattern: 'Traversal' },
            { id: 45, name: 'Binary Tree Preorder Traversal', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/binary-tree-preorder-traversal/', pattern: 'Traversal' },
            { id: 46, name: 'Binary Tree Postorder Traversal', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/binary-tree-postorder-traversal/', pattern: 'Traversal' },
            { id: 47, name: 'Invert Binary Tree', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/invert-binary-tree/', pattern: 'DFS' },
            { id: 48, name: 'Maximum Depth of Binary Tree', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/', pattern: 'DFS' },
            { id: 49, name: 'Diameter of Binary Tree', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/diameter-of-binary-tree/', pattern: 'DFS' },
            { id: 50, name: 'Balanced Binary Tree', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/balanced-binary-tree/', pattern: 'DFS' },
            { id: 51, name: 'Same Tree', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/same-tree/', pattern: 'DFS' }
        ]
    },
    9: { title: 'BST Operations', category: 'trees', focus: 'BST properties',
        problems: [
            { id: 52, name: 'Subtree of Another Tree', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/subtree-of-another-tree/', pattern: 'DFS' },
            { id: 53, name: 'Lowest Common Ancestor of a BST', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/', pattern: 'BST' },
            { id: 54, name: 'Insert into a BST', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/insert-into-a-binary-search-tree/', pattern: 'BST' },
            { id: 55, name: 'Delete Node in a BST', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/delete-node-in-a-bst/', pattern: 'BST' },
            { id: 56, name: 'Binary Tree Level Order Traversal', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/binary-tree-level-order-traversal/', pattern: 'BFS' },
            { id: 57, name: 'Binary Tree Right Side View', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/binary-tree-right-side-view/', pattern: 'BFS' },
            { id: 58, name: 'Validate Binary Search Tree', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/validate-binary-search-tree/', pattern: 'BST' },
            { id: 59, name: 'Kth Smallest Element In a BST', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/', pattern: 'BST + Inorder' }
        ]
    },
    10: { title: 'Tree Construction', category: 'trees', focus: 'Building trees',
        problems: [
            { id: 60, name: 'Construct Binary Tree From Preorder And Inorder', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/', pattern: 'Construction' },
            { id: 61, name: 'Construct Quad Tree', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/construct-quad-tree/', pattern: 'Recursion' },
            { id: 62, name: 'Count Good Nodes In Binary Tree', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/count-good-nodes-in-binary-tree/', pattern: 'DFS' },
            { id: 63, name: 'House Robber III', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/house-robber-iii/', pattern: 'Tree DP' },
            { id: 64, name: 'Delete Leaves With a Given Value', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/delete-leaves-with-a-given-value/', pattern: 'DFS' }
        ]
    },
    11: { title: 'Hard Trees', category: 'trees', focus: 'Advanced tree problems',
        problems: [
            { id: 65, name: 'Binary Tree Maximum Path Sum', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/', pattern: 'DFS' },
            { id: 66, name: 'Serialize And Deserialize Binary Tree', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/', pattern: 'BFS/DFS' }
        ]
    },
    12: { title: 'Stack Basics', category: 'stack', focus: 'Stack operations',
        problems: [
            { id: 67, name: 'Baseball Game', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/baseball-game/', pattern: 'Stack' },
            { id: 68, name: 'Valid Parentheses', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/valid-parentheses/', pattern: 'Stack' },
            { id: 69, name: 'Implement Stack Using Queues', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/implement-stack-using-queues/', pattern: 'Design' },
            { id: 70, name: 'Implement Queue using Stacks', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/implement-queue-using-stacks/', pattern: 'Design' },
            { id: 71, name: 'Min Stack', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/min-stack/', pattern: 'Stack Design' },
            { id: 72, name: 'Evaluate Reverse Polish Notation', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/', pattern: 'Stack' }
        ]
    },
    13: { title: 'Monotonic Stack', category: 'stack', focus: 'Monotonic stack patterns',
        problems: [
            { id: 73, name: 'Asteroid Collision', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/asteroid-collision/', pattern: 'Stack' },
            { id: 74, name: 'Daily Temperatures', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/daily-temperatures/', pattern: 'Monotonic Stack' },
            { id: 75, name: 'Online Stock Span', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/online-stock-span/', pattern: 'Monotonic Stack' },
            { id: 76, name: 'Car Fleet', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/car-fleet/', pattern: 'Stack' },
            { id: 77, name: 'Simplify Path', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/simplify-path/', pattern: 'Stack' },
            { id: 78, name: 'Decode String', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/decode-string/', pattern: 'Stack' },
            { id: 79, name: 'Maximum Frequency Stack', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/maximum-frequency-stack/', pattern: 'Stack + Hash' },
            { id: 80, name: 'Largest Rectangle In Histogram', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/largest-rectangle-in-histogram/', pattern: 'Monotonic Stack' }
        ]
    },
    14: { title: 'REVISION 2 - Trees + Stack', category: 'revision', focus: 'Week 2 consolidation', problems: [], isRevision: true,
        revisionTasks: ['Re-solve 3 failed Tree problems', 'Re-solve 2 failed Stack problems', 'Pattern summary: Tree DFS/BFS, BST, Monotonic Stack', 'Mock: 1 Tree + 1 Stack + 1 mixed']
    },

    // ========== WEEK 3: GRAPHS ==========
    15: { title: 'Graph DFS/BFS', category: 'graphs', focus: 'Island problems',
        problems: [
            { id: 81, name: 'Island Perimeter', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/island-perimeter/', pattern: 'Grid' },
            { id: 82, name: 'Verifying An Alien Dictionary', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/verifying-an-alien-dictionary/', pattern: 'Hash' },
            { id: 83, name: 'Find the Town Judge', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/find-the-town-judge/', pattern: 'Graph' },
            { id: 84, name: 'Number of Islands', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/number-of-islands/', pattern: 'DFS/BFS' },
            { id: 85, name: 'Max Area of Island', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/max-area-of-island/', pattern: 'DFS' },
            { id: 86, name: 'Clone Graph', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/clone-graph/', pattern: 'DFS/BFS' },
            { id: 87, name: 'Walls And Gates', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/walls-and-gates/', pattern: 'BFS' },
            { id: 88, name: 'Rotting Oranges', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/rotting-oranges/', pattern: 'BFS' }
        ]
    },
    16: { title: 'More BFS/DFS', category: 'graphs', focus: 'Grid traversal',
        problems: [
            { id: 89, name: 'Pacific Atlantic Water Flow', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/pacific-atlantic-water-flow/', pattern: 'DFS' },
            { id: 90, name: 'Surrounded Regions', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/surrounded-regions/', pattern: 'DFS' },
            { id: 91, name: 'Open The Lock', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/open-the-lock/', pattern: 'BFS' },
            { id: 92, name: 'Course Schedule', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/course-schedule/', pattern: 'Topological Sort' },
            { id: 93, name: 'Course Schedule II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/course-schedule-ii/', pattern: 'Topological Sort' },
            { id: 94, name: 'Graph Valid Tree', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/graph-valid-tree/', pattern: 'Union Find' }
        ]
    },
    17: { title: 'Union Find', category: 'graphs', focus: 'Union Find patterns',
        problems: [
            { id: 95, name: 'Course Schedule IV', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/course-schedule-iv/', pattern: 'Floyd-Warshall' },
            { id: 96, name: 'Number of Connected Components', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/', pattern: 'Union Find' },
            { id: 97, name: 'Redundant Connection', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/redundant-connection/', pattern: 'Union Find' },
            { id: 98, name: 'Accounts Merge', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/accounts-merge/', pattern: 'Union Find' },
            { id: 99, name: 'Evaluate Division', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/evaluate-division/', pattern: 'DFS/Union Find' },
            { id: 100, name: 'Minimum Height Trees', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/minimum-height-trees/', pattern: 'BFS' }
        ]
    },
    18: { title: 'Shortest Path', category: 'graphs', focus: 'Dijkstra and MST',
        problems: [
            { id: 101, name: 'Word Ladder', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/word-ladder/', pattern: 'BFS' },
            { id: 102, name: 'Path with Minimum Effort', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/path-with-minimum-effort/', pattern: 'Binary Search + BFS' },
            { id: 103, name: 'Network Delay Time', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/network-delay-time/', pattern: 'Dijkstra' },
            { id: 104, name: 'Reconstruct Itinerary', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/reconstruct-itinerary/', pattern: 'Eulerian Path' },
            { id: 105, name: 'Min Cost to Connect All Points', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/min-cost-to-connect-all-points/', pattern: 'MST' },
            { id: 106, name: 'Swim In Rising Water', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/swim-in-rising-water/', pattern: 'Binary Search + BFS' }
        ]
    },
    19: { title: 'Hard Graphs', category: 'graphs', focus: 'Advanced graph algorithms',
        problems: [
            { id: 107, name: 'Alien Dictionary', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/alien-dictionary/', pattern: 'Topological Sort' },
            { id: 108, name: 'Cheapest Flights Within K Stops', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/', pattern: 'Bellman-Ford' },
            { id: 109, name: 'Find Critical and Pseudo Critical Edges', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/', pattern: 'MST' },
            { id: 110, name: 'Build a Matrix With Conditions', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/build-a-matrix-with-conditions/', pattern: 'Topological Sort' },
            { id: 111, name: 'Greatest Common Divisor Traversal', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/greatest-common-divisor-traversal/', pattern: 'Union Find' }
        ]
    },
    20: { title: 'Binary Search', category: 'binary-search', focus: 'Binary search patterns',
        problems: [
            { id: 112, name: 'Binary Search', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/binary-search/', pattern: 'Binary Search' },
            { id: 113, name: 'Search Insert Position', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/search-insert-position/', pattern: 'Binary Search' },
            { id: 114, name: 'Guess Number Higher Or Lower', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/guess-number-higher-or-lower/', pattern: 'Binary Search' },
            { id: 115, name: 'Sqrt(x)', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/sqrtx/', pattern: 'Binary Search' },
            { id: 116, name: 'Search a 2D Matrix', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/search-a-2d-matrix/', pattern: 'Binary Search' },
            { id: 117, name: 'Koko Eating Bananas', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/koko-eating-bananas/', pattern: 'Binary Search' },
            { id: 118, name: 'Capacity to Ship Packages', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/', pattern: 'Binary Search' },
            { id: 119, name: 'Find Minimum In Rotated Sorted Array', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/', pattern: 'Binary Search' }
        ]
    },
    21: { title: 'REVISION 3 - Graphs + Binary Search', category: 'revision', focus: 'Week 3 consolidation', problems: [], isRevision: true,
        revisionTasks: ['Re-solve 3-4 failed Graph problems', 'Re-solve 2 failed Binary Search problems', 'Pattern summary: BFS/DFS, Topo Sort, Union Find, Dijkstra', 'Mock: 2 Graph + 1 Binary Search']
    },

    // ========== WEEK 4: BACKTRACKING + LINKED LIST ==========
    22: { title: 'Binary Search Advanced', category: 'binary-search', focus: 'Advanced BS patterns',
        problems: [
            { id: 120, name: 'Search In Rotated Sorted Array', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/search-in-rotated-sorted-array/', pattern: 'Binary Search' },
            { id: 121, name: 'Search In Rotated Sorted Array II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/', pattern: 'Binary Search' },
            { id: 122, name: 'Time Based Key Value Store', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/time-based-key-value-store/', pattern: 'Binary Search' },
            { id: 123, name: 'Split Array Largest Sum', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/split-array-largest-sum/', pattern: 'Binary Search' },
            { id: 124, name: 'Median of Two Sorted Arrays', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/median-of-two-sorted-arrays/', pattern: 'Binary Search' },
            { id: 125, name: 'Find in Mountain Array', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/find-in-mountain-array/', pattern: 'Binary Search' }
        ]
    },
    23: { title: 'Backtracking I', category: 'backtracking', focus: 'Subsets and combinations',
        problems: [
            { id: 126, name: 'Sum of All Subsets XOR Total', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/sum-of-all-subset-xor-totals/', pattern: 'Backtracking' },
            { id: 127, name: 'Subsets', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/subsets/', pattern: 'Backtracking' },
            { id: 128, name: 'Combination Sum', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/combination-sum/', pattern: 'Backtracking' },
            { id: 129, name: 'Combination Sum II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/combination-sum-ii/', pattern: 'Backtracking' },
            { id: 130, name: 'Combinations', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/combinations/', pattern: 'Backtracking' },
            { id: 131, name: 'Permutations', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/permutations/', pattern: 'Backtracking' },
            { id: 132, name: 'Subsets II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/subsets-ii/', pattern: 'Backtracking' },
            { id: 133, name: 'Permutations II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/permutations-ii/', pattern: 'Backtracking' }
        ]
    },
    24: { title: 'Backtracking II', category: 'backtracking', focus: 'Hard backtracking',
        problems: [
            { id: 134, name: 'Generate Parentheses', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/generate-parentheses/', pattern: 'Backtracking' },
            { id: 135, name: 'Word Search', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/word-search/', pattern: 'Backtracking' },
            { id: 136, name: 'Palindrome Partitioning', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/palindrome-partitioning/', pattern: 'Backtracking' },
            { id: 137, name: 'Letter Combinations of a Phone Number', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/', pattern: 'Backtracking' },
            { id: 138, name: 'Matchsticks to Square', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/matchsticks-to-square/', pattern: 'Backtracking' },
            { id: 139, name: 'Partition to K Equal Sum Subsets', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/partition-to-k-equal-sum-subsets/', pattern: 'Backtracking' }
        ]
    },
    25: { title: 'Hard Backtracking + Trie', category: 'backtracking', focus: 'N-Queens and Trie',
        problems: [
            { id: 140, name: 'N Queens', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/n-queens/', pattern: 'Backtracking' },
            { id: 141, name: 'N Queens II', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/n-queens-ii/', pattern: 'Backtracking' },
            { id: 142, name: 'Word Break II', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/word-break-ii/', pattern: 'DP + Backtrack' },
            { id: 143, name: 'Implement Trie Prefix Tree', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/implement-trie-prefix-tree/', pattern: 'Trie' },
            { id: 144, name: 'Design Add And Search Words Data Structure', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/', pattern: 'Trie' },
            { id: 145, name: 'Extra Characters in a String', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/extra-characters-in-a-string/', pattern: 'DP + Trie' },
            { id: 146, name: 'Word Search II', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/word-search-ii/', pattern: 'Backtracking + Trie' }
        ]
    },
    26: { title: 'Linked List Basics', category: 'linked-list', focus: 'Basic LL operations',
        problems: [
            { id: 147, name: 'Reverse Linked List', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/reverse-linked-list/', pattern: 'Reversal' },
            { id: 148, name: 'Merge Two Sorted Lists', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/merge-two-sorted-lists/', pattern: 'Merge' },
            { id: 149, name: 'Linked List Cycle', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/linked-list-cycle/', pattern: 'Fast-Slow Pointer' },
            { id: 150, name: 'Reorder List', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/reorder-list/', pattern: 'Multiple Techniques' },
            { id: 151, name: 'Remove Nth Node From End', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/', pattern: 'Two Pointer' },
            { id: 152, name: 'Copy List With Random Pointer', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/copy-list-with-random-pointer/', pattern: 'Hash/Interweave' },
            { id: 153, name: 'Add Two Numbers', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/add-two-numbers/', pattern: 'Math + LL' }
        ]
    },
    27: { title: 'Linked List Advanced', category: 'linked-list', focus: 'Advanced LL patterns',
        problems: [
            { id: 154, name: 'Find The Duplicate Number', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/find-the-duplicate-number/', pattern: 'Fast-Slow Pointer' },
            { id: 155, name: 'Reverse Linked List II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/reverse-linked-list-ii/', pattern: 'Reversal' },
            { id: 156, name: 'Design Circular Queue', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/design-circular-queue/', pattern: 'Design' },
            { id: 157, name: 'LRU Cache', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/lru-cache/', pattern: 'Hash + DLL' },
            { id: 158, name: 'LFU Cache', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/lfu-cache/', pattern: 'Hash + DLL' },
            { id: 159, name: 'Merge K Sorted Lists', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/merge-k-sorted-lists/', pattern: 'Heap' },
            { id: 160, name: 'Reverse Nodes In K Group', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/reverse-nodes-in-k-group/', pattern: 'LL Reversal' }
        ]
    },
    28: { title: 'REVISION 4 - Backtracking + LL', category: 'revision', focus: 'Week 4 consolidation', problems: [], isRevision: true,
        revisionTasks: ['Re-solve 2-3 failed Backtracking problems', 'Re-solve 2 failed Linked List problems', 'Practice Trie implementation', 'Pattern summary: Backtracking template, LL reversal, Trie', 'Mock: 1 Backtracking + 1 LL + 1 mixed']
    },

    // ========== WEEK 5: HEAP + SLIDING WINDOW + ARRAYS ==========
    29: { title: 'Heap Basics', category: 'heap', focus: 'Priority queue operations',
        problems: [
            { id: 161, name: 'Kth Largest Element In a Stream', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/', pattern: 'Min Heap' },
            { id: 162, name: 'Last Stone Weight', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/last-stone-weight/', pattern: 'Max Heap' },
            { id: 163, name: 'K Closest Points to Origin', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/k-closest-points-to-origin/', pattern: 'Heap' },
            { id: 164, name: 'Kth Largest Element In An Array', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/kth-largest-element-in-an-array/', pattern: 'Heap/QuickSelect' },
            { id: 165, name: 'Task Scheduler', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/task-scheduler/', pattern: 'Greedy + Heap' },
            { id: 166, name: 'Design Twitter', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/design-twitter/', pattern: 'Heap + Hash' },
            { id: 167, name: 'Single Threaded CPU', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/single-threaded-cpu/', pattern: 'Heap' },
            { id: 168, name: 'Reorganize String', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/reorganize-string/', pattern: 'Heap + Greedy' }
        ]
    },
    30: { title: 'Heap Advanced', category: 'heap', focus: 'Advanced heap patterns',
        problems: [
            { id: 169, name: 'Longest Happy String', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/longest-happy-string/', pattern: 'Heap + Greedy' },
            { id: 170, name: 'Car Pooling', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/car-pooling/', pattern: 'Sorting/Heap' },
            { id: 171, name: 'Find Median From Data Stream', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/find-median-from-data-stream/', pattern: 'Two Heaps' },
            { id: 172, name: 'IPO', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/ipo/', pattern: 'Two Heaps' },
            { id: 173, name: 'Lemonade Change', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/lemonade-change/', pattern: 'Greedy' },
            { id: 174, name: 'Partition Labels', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/partition-labels/', pattern: 'Greedy' },
            { id: 175, name: 'Valid Parenthesis String', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/valid-parenthesis-string/', pattern: 'Greedy' },
            { id: 176, name: 'Candy', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/candy/', pattern: 'Greedy' }
        ]
    },
    31: { title: 'Sliding Window', category: 'sliding-window', focus: 'Window patterns',
        problems: [
            { id: 177, name: 'Contains Duplicate II', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/contains-duplicate-ii/', pattern: 'Sliding Window' },
            { id: 178, name: 'Best Time to Buy And Sell Stock', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/', pattern: 'Sliding Window' },
            { id: 179, name: 'Longest Substring Without Repeating', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', pattern: 'Sliding Window' },
            { id: 180, name: 'Longest Repeating Character Replacement', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/longest-repeating-character-replacement/', pattern: 'Sliding Window' },
            { id: 181, name: 'Permutation In String', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/permutation-in-string/', pattern: 'Sliding Window' },
            { id: 182, name: 'Minimum Size Subarray Sum', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/minimum-size-subarray-sum/', pattern: 'Sliding Window' },
            { id: 183, name: 'Find K Closest Elements', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/find-k-closest-elements/', pattern: 'Binary Search/Sliding Window' },
            { id: 184, name: 'Minimum Window Substring', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/minimum-window-substring/', pattern: 'Sliding Window' },
            { id: 185, name: 'Sliding Window Maximum', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/sliding-window-maximum/', pattern: 'Monotonic Deque' }
        ]
    },
    32: { title: 'Arrays & Hashing', category: 'arrays', focus: 'Array manipulation',
        problems: [
            { id: 186, name: 'Concatenation of Array', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/concatenation-of-array/', pattern: 'Array' },
            { id: 187, name: 'Contains Duplicate', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/contains-duplicate/', pattern: 'Hash Set' },
            { id: 188, name: 'Valid Anagram', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/valid-anagram/', pattern: 'Hash Map' },
            { id: 189, name: 'Two Sum', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/two-sum/', pattern: 'Hash Map' },
            { id: 190, name: 'Longest Common Prefix', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/longest-common-prefix/', pattern: 'String' },
            { id: 191, name: 'Group Anagrams', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/group-anagrams/', pattern: 'Hash Map' },
            { id: 192, name: 'Remove Element', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/remove-element/', pattern: 'Two Pointer' },
            { id: 193, name: 'Majority Element', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/majority-element/', pattern: 'Boyer-Moore' },
            { id: 194, name: 'Design HashSet', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/design-hashset/', pattern: 'Design' },
            { id: 195, name: 'Design HashMap', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/design-hashmap/', pattern: 'Design' }
        ]
    },
    33: { title: 'Arrays Advanced', category: 'arrays', focus: 'Advanced array patterns',
        problems: [
            { id: 196, name: 'Sort an Array', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/sort-an-array/', pattern: 'Sorting' },
            { id: 197, name: 'Sort Colors', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/sort-colors/', pattern: 'Dutch National Flag' },
            { id: 198, name: 'Top K Frequent Elements', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/top-k-frequent-elements/', pattern: 'Bucket Sort/Heap' },
            { id: 199, name: 'Encode and Decode Strings', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/encode-and-decode-strings/', pattern: 'String' },
            { id: 200, name: 'Range Sum Query 2D Immutable', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/range-sum-query-2d-immutable/', pattern: 'Prefix Sum' },
            { id: 201, name: 'Product of Array Except Self', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/product-of-array-except-self/', pattern: 'Prefix/Suffix' },
            { id: 202, name: 'Valid Sudoku', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/valid-sudoku/', pattern: 'Hash Set' },
            { id: 203, name: 'Longest Consecutive Sequence', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/longest-consecutive-sequence/', pattern: 'Hash Set' },
            { id: 204, name: 'Best Time to Buy And Sell Stock II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/', pattern: 'Greedy' },
            { id: 205, name: 'Majority Element II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/majority-element-ii/', pattern: 'Boyer-Moore' },
            { id: 206, name: 'Subarray Sum Equals K', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/subarray-sum-equals-k/', pattern: 'Prefix Sum' },
            { id: 207, name: 'First Missing Positive', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/first-missing-positive/', pattern: 'Cyclic Sort' }
        ]
    },
    34: { title: 'Two Pointer + Intervals + Math + Bit', category: 'two-pointer', focus: 'Final topics',
        problems: [
            { id: 208, name: 'Reverse String', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/reverse-string/', pattern: 'Two Pointer' },
            { id: 209, name: 'Valid Palindrome', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/valid-palindrome/', pattern: 'Two Pointer' },
            { id: 210, name: 'Valid Palindrome II', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/valid-palindrome-ii/', pattern: 'Two Pointer' },
            { id: 211, name: 'Merge Strings Alternately', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/merge-strings-alternately/', pattern: 'Two Pointer' },
            { id: 212, name: 'Merge Sorted Array', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/merge-sorted-array/', pattern: 'Two Pointer' },
            { id: 213, name: 'Remove Duplicates From Sorted Array', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/', pattern: 'Two Pointer' },
            { id: 214, name: 'Two Sum II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/', pattern: 'Two Pointer' },
            { id: 215, name: '3Sum', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/3sum/', pattern: 'Two Pointer' },
            { id: 216, name: '4Sum', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/4sum/', pattern: 'Two Pointer' },
            { id: 217, name: 'Rotate Array', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/rotate-array/', pattern: 'Reversal' },
            { id: 218, name: 'Container With Most Water', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/container-with-most-water/', pattern: 'Two Pointer' },
            { id: 219, name: 'Boats to Save People', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/boats-to-save-people/', pattern: 'Two Pointer' },
            { id: 220, name: 'Trapping Rain Water', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/trapping-rain-water/', pattern: 'Two Pointer' }
        ]
    },
    35: { title: 'FINAL: Intervals + Math + Bit', category: 'intervals', focus: 'Final consolidation',
        problems: [
            { id: 221, name: 'Insert Interval', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/insert-interval/', pattern: 'Intervals' },
            { id: 222, name: 'Merge Intervals', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/merge-intervals/', pattern: 'Intervals' },
            { id: 223, name: 'Non Overlapping Intervals', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/non-overlapping-intervals/', pattern: 'Intervals' },
            { id: 224, name: 'Meeting Rooms', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/meeting-rooms/', pattern: 'Intervals' },
            { id: 225, name: 'Meeting Rooms II', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/meeting-rooms-ii/', pattern: 'Intervals + Heap' },
            { id: 226, name: 'Meeting Rooms III', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/meeting-rooms-iii/', pattern: 'Intervals + Heap' },
            { id: 227, name: 'Minimum Interval to Include Each Query', difficulty: 'hard', leetcode: 'https://leetcode.com/problems/minimum-interval-to-include-each-query/', pattern: 'Sorting + Heap' },
            { id: 228, name: 'Excel Sheet Column Title', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/excel-sheet-column-title/', pattern: 'Math' },
            { id: 229, name: 'Greatest Common Divisor of Strings', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/greatest-common-divisor-of-strings/', pattern: 'Math' },
            { id: 230, name: 'Insert Greatest Common Divisors in Linked List', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/', pattern: 'LL + Math' },
            { id: 231, name: 'Transpose Matrix', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/transpose-matrix/', pattern: 'Matrix' },
            { id: 232, name: 'Rotate Image', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/rotate-image/', pattern: 'Matrix' },
            { id: 233, name: 'Spiral Matrix', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/spiral-matrix/', pattern: 'Matrix' },
            { id: 234, name: 'Set Matrix Zeroes', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/set-matrix-zeroes/', pattern: 'Matrix' },
            { id: 235, name: 'Happy Number', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/happy-number/', pattern: 'Math' },
            { id: 236, name: 'Plus One', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/plus-one/', pattern: 'Math' },
            { id: 237, name: 'Roman to Integer', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/roman-to-integer/', pattern: 'Math' },
            { id: 238, name: 'Pow(x, n)', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/powx-n/', pattern: 'Math' },
            { id: 239, name: 'Multiply Strings', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/multiply-strings/', pattern: 'Math' },
            { id: 240, name: 'Detect Squares', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/detect-squares/', pattern: 'Hash + Math' },
            { id: 241, name: 'Single Number', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/single-number/', pattern: 'Bit XOR' },
            { id: 242, name: 'Number of 1 Bits', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/number-of-1-bits/', pattern: 'Bit' },
            { id: 243, name: 'Counting Bits', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/counting-bits/', pattern: 'Bit + DP' },
            { id: 244, name: 'Add Binary', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/add-binary/', pattern: 'Bit' },
            { id: 245, name: 'Reverse Bits', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/reverse-bits/', pattern: 'Bit' },
            { id: 246, name: 'Missing Number', difficulty: 'easy', leetcode: 'https://leetcode.com/problems/missing-number/', pattern: 'Bit/Math' },
            { id: 247, name: 'Sum of Two Integers', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/sum-of-two-integers/', pattern: 'Bit' },
            { id: 248, name: 'Reverse Integer', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/reverse-integer/', pattern: 'Math' },
            { id: 249, name: 'Bitwise AND of Numbers Range', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/bitwise-and-of-numbers-range/', pattern: 'Bit' },
            { id: 250, name: 'Minimum Array End', difficulty: 'medium', leetcode: 'https://leetcode.com/problems/minimum-array-end/', pattern: 'Bit' }
        ]
    }
};

// Helper functions
const getAllCategories = () => [...new Set(Object.values(PROBLEMS_BY_DAY).filter(d => d.category !== 'revision').map(d => d.category))];
const getAllProblems = () => Object.entries(PROBLEMS_BY_DAY).flatMap(([day, data]) => (data.problems || []).map(p => ({ ...p, day: parseInt(day), category: data.category })));
const getTotalProblemCount = () => getAllProblems().length;

window.STUDY_PLAN = STUDY_PLAN;
window.CATEGORIES = CATEGORIES;
window.PROBLEMS_BY_DAY = PROBLEMS_BY_DAY;
window.getAllCategories = getAllCategories;
window.getAllProblems = getAllProblems;
window.getTotalProblemCount = getTotalProblemCount;