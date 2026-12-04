// src/logic/discreteMath.js
/**
 * THE DISCRETE DETECTIVE — MATHEMATICAL LOGIC ENGINE
 * Formal Discrete Mathematics implementations powering game mechanics:
 * 1. Set Theory (Evidence collections, Venn intersections, attribute sieves)
 * 2. Graph Theory (Suspect-Location adjacency networks, route tracing, bridges)
 * 3. Propositional Logic (Truth values, inference rules, contradiction detection)
 * 4. Binary Relations (Equivalence relations, transitivity, alibi corroboration)
 * 5. Combinatorics (Permutations, combinations, search space sizing)
 * 6. Sequences & Partial Orders (Topological sorting of crime timelines)
 */

// =============================================================================
// 1. SET THEORY ENGINE
// =============================================================================
export const SetTheory = {
  /**
   * Set intersection: A ∩ B
   * Returns elements present in both setA and setB.
   */
  intersection(setA, setB) {
    const bSet = new Set(setB);
    return Array.from(new Set(setA)).filter((item) => bSet.has(item));
  },

  /**
   * Set union: A ∪ B
   * Returns all unique elements present in setA, setB, or both.
   */
  union(setA, setB) {
    return Array.from(new Set([...setA, ...setB]));
  },

  /**
   * Set difference (Relative Complement): A \ B
   * Returns elements present in setA but NOT in setB.
   */
  difference(setA, setB) {
    const bSet = new Set(setB);
    return Array.from(new Set(setA)).filter((item) => !bSet.has(item));
  },

  /**
   * Symmetric difference: A △ B = (A \ B) ∪ (B \ A)
   */
  symmetricDifference(setA, setB) {
    const aDiff = this.difference(setA, setB);
    const bDiff = this.difference(setB, setA);
    return this.union(aDiff, bDiff);
  },

  /**
   * Subset check: A ⊆ B
   */
  isSubset(subset, superset) {
    const superSet = new Set(superset);
    return subset.every((item) => superSet.has(item));
  },

  /**
   * Jaccard Similarity Coefficient: |A ∩ B| / |A ∪ B|
   * Measures similarity between evidence sets.
   */
  jaccardSimilarity(setA, setB) {
    const inter = this.intersection(setA, setB).length;
    const uni = this.union(setA, setB).length;
    if (uni === 0) return 1.0;
    return Number((inter / uni).toFixed(3));
  },

  /**
   * Evaluates suspect attribute sieve: ⋂ S_i
   * Given an array of criteria sets (e.g. suspects matching footprint, key, time),
   * finds suspects satisfying all conditions.
   */
  attributeSieve(criteriaSets) {
    if (!criteriaSets || criteriaSets.length === 0) return [];
    return criteriaSets.reduce((acc, curr) => this.intersection(acc, curr));
  }
};

// =============================================================================
// 2. GRAPH THEORY ENGINE
// =============================================================================
export class InvestigationGraph {
  constructor(isDirected = false) {
    this.isDirected = isDirected;
    this.vertices = new Map(); // id -> { id, label, type, metadata }
    this.adjacencyList = new Map(); // id -> Array<{ neighborId, label, weight }>
  }

  addVertex(id, label = id, type = "generic", metadata = {}) {
    if (!this.vertices.has(id)) {
      this.vertices.set(id, { id, label, type, metadata });
      this.adjacencyList.set(id, []);
    }
    return this;
  }

  addEdge(u, v, label = "connected", weight = 1) {
    this.addVertex(u);
    this.addVertex(v);

    this.adjacencyList.get(u).push({ neighborId: v, label, weight });
    if (!this.isDirected) {
      this.adjacencyList.get(v).push({ neighborId: u, label, weight });
    }
    return this;
  }

  getNeighbors(id) {
    return this.adjacencyList.get(id) || [];
  }

  getDegree(id) {
    return (this.adjacencyList.get(id) || []).length;
  }

  /**
   * Breadth-First Search shortest path between two nodes
   * Useful for finding suspect movement routes through crime locations.
   */
  findShortestPath(startId, endId) {
    if (!this.vertices.has(startId) || !this.vertices.has(endId)) return null;
    if (startId === endId) return [startId];

    const queue = [[startId]];
    const visited = new Set([startId]);

    while (queue.length > 0) {
      const path = queue.shift();
      const current = path[path.length - 1];

      for (const edge of this.getNeighbors(current)) {
        const neighbor = edge.neighborId;
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          const newPath = [...path, neighbor];
          if (neighbor === endId) {
            return newPath;
          }
          queue.push(newPath);
        }
      }
    }
    return null; // No path found
  }

  /**
   * Cycle detection (Tarjan's/DFS algorithm)
   * Detects circular alibis: A verifies B, B verifies C, C verifies A.
   */
  hasCycle() {
    const visited = new Set();
    const recStack = new Set();

    const dfs = (node, parent) => {
      visited.add(node);
      recStack.add(node);

      for (const edge of this.getNeighbors(node)) {
        const neighbor = edge.neighborId;
        if (!visited.has(neighbor)) {
          if (dfs(neighbor, node)) return true;
        } else if (this.isDirected ? recStack.has(neighbor) : neighbor !== parent) {
          return true;
        }
      }
      recStack.delete(node);
      return false;
    };

    for (const [v] of this.vertices) {
      if (!visited.has(v)) {
        if (dfs(v, null)) return true;
      }
    }
    return false;
  }

  /**
   * Degree Centrality of all nodes
   * Identifies the most connected suspect or crime scene choke-point.
   */
  getCentralityRanking() {
    const ranking = [];
    for (const [id, vertex] of this.vertices) {
      ranking.push({
        id,
        label: vertex.label,
        type: vertex.type,
        degree: this.getDegree(id)
      });
    }
    return ranking.sort((a, b) => b.degree - a.degree);
  }

  /**
   * Exports graph to an edge-list representation for visualization
   */
  toJSON() {
    const nodes = Array.from(this.vertices.values());
    const edges = [];
    const seen = new Set();

    for (const [u, edgeList] of this.adjacencyList) {
      for (const edge of edgeList) {
        const key = this.isDirected ? `${u}->${edge.neighborId}` : [u, edge.neighborId].sort().join("--");
        if (!seen.has(key)) {
          seen.add(key);
          edges.push({
            source: u,
            target: edge.neighborId,
            label: edge.label,
            weight: edge.weight
          });
        }
      }
    }
    return { nodes, edges };
  }
}

// =============================================================================
// 3. PROPOSITIONAL LOGIC ENGINE
// =============================================================================
export const PropositionLogic = {
  /**
   * Evaluates a boolean logic expression against truth assignments
   * Operators supported: AND (&, ∧), OR (|, ∨), NOT (!, ¬), IMPLIES (->, ⇒), IFF (<->, ⇔)
   */
  evaluate(statement, assignment = {}) {
    if (typeof statement === "boolean") return statement;
    if (typeof statement === "string" && assignment[statement] !== undefined) {
      return Boolean(assignment[statement]);
    }
    return Boolean(statement);
  },

  /**
   * Conjunction: P ∧ Q
   */
  and(p, q) {
    return Boolean(p && q);
  },

  /**
   * Disjunction: P ∨ Q
   */
  or(p, q) {
    return Boolean(p || q);
  },

  /**
   * Negation: ¬P
   */
  not(p) {
    return !p;
  },

  /**
   * Material Implication: P ⇒ Q  (equivalent to ¬P ∨ Q)
   */
  implies(p, q) {
    return !p || Boolean(q);
  },

  /**
   * Biconditional: P ⇔ Q (equivalent to (P ⇒ Q) ∧ (Q ⇒ P))
   */
  iff(p, q) {
    return Boolean(p) === Boolean(q);
  },

  /**
   * Detects logical contradiction: P ∧ ¬P = FALSE (Absurdity ⊥)
   * Evaluates if Statement A and Statement B cannot both be true simultaneously.
   */
  detectContradiction(statementA, statementB, alibiFact) {
    // Physical evidence verification
    if (alibiFact && statementA.asserts !== alibiFact.trueValue) {
      return {
        isContradiction: true,
        reason: `Contradiction detected: ${statementA.speaker} claims [${statementA.text}], but verified physical evidence confirms [${alibiFact.description}].`,
        formalNotation: `P ∧ ¬P ⊢ ⊥ (Absurdity)`
      };
    }

    // Both claim mutually exclusive states
    if (statementA.variable === statementB.variable && statementA.asserts !== statementB.asserts) {
      return {
        isContradiction: true,
        reason: `Contradiction detected: ${statementA.speaker} asserts '${statementA.text}', but ${statementB.speaker} asserts '${statementB.text}' under variable [${statementA.variable}].`,
        formalNotation: `P ∧ ¬P ⊢ ⊥ (Absurdity)`
      };
    }

    return {
      isContradiction: false,
      reason: "No direct propositional contradiction."
    };
  },

  /**
   * Modus Tollens Rule of Inference:
   * Premise 1: P ⇒ Q (If suspect was in vault, their fingerprint would be on safe)
   * Premise 2: ¬Q (Fingerprint was NOT on safe)
   * Conclusion: ¬P (Suspect was NOT in vault)
   */
  applyModusTollens(implicationPremise, negatedConsequent) {
    if (implicationPremise.consequent === negatedConsequent.variable && negatedConsequent.truthValue === false) {
      return {
        valid: true,
        inferredVariable: implicationPremise.antecedent,
        inferredValue: false,
        formalFormula: "((P ⇒ Q) ∧ ¬Q) ⊢ ¬P (Modus Tollens)"
      };
    }
    return { valid: false };
  }
};

// =============================================================================
// 4. BINARY RELATIONS ENGINE
// =============================================================================
export const BinaryRelations = {
  /**
   * Checks if relation R on set S is Reflexive:
   * ∀x ∈ S: (x, x) ∈ R
   */
  isReflexive(set, pairs) {
    const pairSet = new Set(pairs.map(([a, b]) => `${a},${b}`));
    return set.every((x) => pairSet.has(`${x},${x}`));
  },

  /**
   * Checks if relation R is Symmetric:
   * ∀x, y: (x, y) ∈ R ⇒ (y, x) ∈ R
   * (e.g. Alibi witness pairing: "A was with B" ⇒ "B was with A")
   */
  isSymmetric(pairs) {
    const pairSet = new Set(pairs.map(([a, b]) => `${a},${b}`));
    return pairs.every(([a, b]) => pairSet.has(`${b},${a}`));
  },

  /**
   * Checks if relation R is Transitive:
   * ∀x, y, z: ((x, y) ∈ R ∧ (y, z) ∈ R) ⇒ (x, z) ∈ R
   */
  isTransitive(pairs) {
    const pairSet = new Set(pairs.map(([a, b]) => `${a},${b}`));
    for (const [x, y] of pairs) {
      for (const [y2, z] of pairs) {
        if (y === y2 && !pairSet.has(`${x},${z}`)) {
          return false;
        }
      }
    }
    return true;
  },

  /**
   * Computes Warshall's Transitive Closure of a binary relation
   */
  transitiveClosure(elements, initialPairs) {
    const n = elements.length;
    const indexMap = new Map(elements.map((el, i) => [el, i]));
    const matrix = Array.from({ length: n }, () => Array(n).fill(false));

    // Populate initial adjacency
    for (const [u, v] of initialPairs) {
      const i = indexMap.get(u);
      const j = indexMap.get(v);
      if (i !== undefined && j !== undefined) {
        matrix[i][j] = true;
      }
    }

    // Warshall's algorithm
    for (const k of Array(n).keys()) {
      for (const i of Array(n).keys()) {
        for (const j of Array(n).keys()) {
          matrix[i][j] = matrix[i][j] || (matrix[i][k] && matrix[k][j]);
        }
      }
    }

    const closurePairs = [];
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (matrix[i][j]) {
          closurePairs.push([elements[i], elements[j]]);
        }
      }
    }
    return closurePairs;
  }
};

// =============================================================================
// 5. COMBINATORICS ENGINE
// =============================================================================
export const Combinatorics = {
  factorial(n) {
    if (n < 0) return 0;
    if (n <= 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  },

  /**
   * Permutations: P(n, r) = n! / (n - r)!
   * Number of ordered arrangements (e.g. keypad pins, ordered timelines).
   */
  permutations(n, r) {
    if (r < 0 || r > n) return 0;
    return Math.round(this.factorial(n) / this.factorial(n - r));
  },

  /**
   * Combinations: C(n, r) = n! / (r! * (n - r)!)
   * Number of unordered selections (e.g. suspect subsets, evidence combinations).
   */
  combinations(n, r) {
    if (r < 0 || r > n) return 0;
    return Math.round(this.factorial(n) / (this.factorial(r) * this.factorial(n - r)));
  },

  /**
   * Generates all permutations of an array
   */
  generatePermutations(arr) {
    if (arr.length <= 1) return [arr];
    const result = [];
    for (let i = 0; i < arr.length; i++) {
      const current = arr[i];
      const remaining = [...arr.slice(0, i), ...arr.slice(i + 1)];
      const subPerms = this.generatePermutations(remaining);
      for (const p of subPerms) {
        result.push([current, ...p]);
      }
    }
    return result;
  }
};

// =============================================================================
// 6. SEQUENCES & PARTIAL ORDERS ENGINE
// =============================================================================
export const SequencesLogic = {
  /**
   * Validates if a user-submitted sequence of events satisfies all temporal partial orders:
   * strictOrders = Array<[eventA, eventB]> meaning eventA MUST occur before eventB (eventA ≺ eventB)
   */
  validatePartialOrder(sequence, strictOrders) {
    const positionMap = new Map();
    sequence.forEach((item, index) => {
      const id = typeof item === "string" ? item : item.id;
      positionMap.set(id, index);
    });

    const violations = [];

    for (const [beforeId, afterId, reason] of strictOrders) {
      const posA = positionMap.get(beforeId);
      const posB = positionMap.get(afterId);

      if (posA === undefined || posB === undefined) continue;

      if (posA > posB) {
        violations.push({
          beforeId,
          afterId,
          posA,
          posB,
          reason: reason || `Event [${beforeId}] must precede [${afterId}] according to timeline evidence.`
        });
      }
    }

    return {
      isValid: violations.length === 0,
      violations,
      formalNotation: violations.length === 0 ? "∀(a, b) ∈ ≺ : pos(a) < pos(b) [Satisfies Poset]" : "∃(a, b) ∈ ≺ : pos(a) > pos(b) [Poset Violation]"
    };
  },

  /**
   * Kahn's Algorithm for Topological Sorting
   * Generates a provably valid chronological sequence from event dependencies.
   */
  topologicalSort(eventIds, dependencies) {
    const inDegree = new Map(eventIds.map((id) => [id, 0]));
    const adj = new Map(eventIds.map((id) => [id, []]));

    for (const [u, v] of dependencies) {
      if (adj.has(u) && inDegree.has(v)) {
        adj.get(u).push(v);
        inDegree.set(v, inDegree.get(v) + 1);
      }
    }

    const queue = eventIds.filter((id) => inDegree.get(id) === 0);
    const sorted = [];

    while (queue.length > 0) {
      const curr = queue.shift();
      sorted.push(curr);

      for (const neighbor of adj.get(curr)) {
        inDegree.set(neighbor, inDegree.get(neighbor) - 1);
        if (inDegree.get(neighbor) === 0) {
          queue.push(neighbor);
        }
      }
    }

    if (sorted.length !== eventIds.length) {
      return { hasCycle: true, sorted: [] }; // Cycle in timeline dependencies
    }
    return { hasCycle: false, sorted };
  }
};
