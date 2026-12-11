#pragma once
#include <algorithm>
#include <array>
#include <bit>
#include <bitset>
#include <climits>
#include <cmath>
#include <cstdint>
#include <cstring>
#include <deque>
#include <functional>
#include <iomanip>
#include <iostream>
#include <list>
#include <map>
#include <numeric>
#include <optional>
#include <queue>
#include <ranges>
#include <set>
#include <sstream>
#include <stack>
#include <string>
#include <tuple>
#include <type_traits>
#include <unordered_map>
#include <unordered_set>
#include <vector>

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int value = 0, ListNode* link = nullptr) : val(value), next(link) {}
};
struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int value = 0, TreeNode* lhs = nullptr, TreeNode* rhs = nullptr)
        : val(value), left(lhs), right(rhs) {}
};

namespace vc {
using namespace std;

inline string quote(const string& value) {
    string out = "\"";
    constexpr char hex[] = "0123456789abcdef";
    for (unsigned char ch : value) {
        if (ch == '"' || ch == '\\') {
            out += '\\';
            out += ch;
        } else if (ch < 32) {
            out += "\\u00";
            out += hex[ch >> 4];
            out += hex[ch & 15];
        } else out += ch;
    }
    return out + '"';
}

inline string join(const vector<string>& items, char open = '[', char close = ']') {
    string out(1, open);
    for (size_t i = 0; i < items.size(); ++i) {
        if (i) out += ',';
        out += items[i];
    }
    return out + close;
}

template <class T> concept Node = requires(const T& n) { n.val; } &&
    (requires(const T& n) { n.next; } || requires(const T& n) { n.left; n.right; });

inline unordered_map<const void*, int> ids;
inline vector<function<string()>> nodes;

template <Node T> int id(const T* ptr);
template <Node T> string link(const T* ptr) {
    return ptr ? to_string(id(ptr)) : "null";
}
template <Node T> int id(const T* ptr) {
    auto [entry, inserted] = ids.try_emplace(ptr, static_cast<int>(nodes.size()));
    if (inserted) {
        nodes.emplace_back([ptr] {
            vector<string> fields = {"\"value\":" + to_string(ptr->val)};
            if constexpr (requires { ptr->next; }) fields.push_back("\"next\":" + link(ptr->next));
            if constexpr (requires { ptr->prev; }) fields.push_back("\"prev\":" + link(ptr->prev));
            if constexpr (requires { ptr->random; }) fields.push_back("\"random\":" + link(ptr->random));
            if constexpr (requires { ptr->left; ptr->right; }) {
                fields.push_back("\"left\":" + link(ptr->left));
                fields.push_back("\"right\":" + link(ptr->right));
            }
            return join(fields, '{', '}');
        });
    }
    return entry->second;
}

struct TrieAccess {
    template <class T> static constexpr bool supported = requires(const T& n) {
        n.children[0];
        requires is_pointer_v<remove_cvref_t<decltype(n.children[0])>>;
    };
    template <class T> static string tree(const T* root) {
        vector<tuple<const T*, char, int>> queue{{root, '*', -1}};
        vector<string> result;
        for (size_t i = 0; i < queue.size(); ++i) {
            auto [node, letter, parent] = queue[i];
            bool end = false;
            if constexpr (requires { node->isEnd; }) end = node->isEnd;
            else if constexpr (requires { node->is_end; }) end = node->is_end;
            else if constexpr (requires { node->ref; }) end = node->ref != -1;
            string row = "{\"label\":" + quote(string(1, letter)) +
                ",\"parent\":" + to_string(parent) + ",\"end\":" + (end ? "true" : "false");
            if constexpr (requires { node->val; }) row += ",\"value\":" + to_string(node->val);
            if constexpr (requires { node->v; }) row += ",\"value\":" + to_string(node->v.size());
            result.push_back(row + '}');
            for (size_t j = 0; j < size(node->children) && queue.size() < 48; ++j)
                if (node->children[j])
                    queue.emplace_back(node->children[j], static_cast<char>('a' + j), static_cast<int>(i));
        }
        return join(result);
    }
};

template <class T> struct Container { static constexpr const char* name = nullptr; };
template <class T, class C, class P> struct Container<priority_queue<T, C, P>> : priority_queue<T, C, P> {
    static constexpr const char* name = "Heap";
    static const C& contents(const priority_queue<T, C, P>& value) { return value.*&Container::c; }
};
template <class T, class C> struct Container<stack<T, C>> : stack<T, C> {
    static constexpr const char* name = "Stack";
    static const C& contents(const stack<T, C>& value) { return value.*&Container::c; }
};
template <class T, class C> struct Container<queue<T, C>> : queue<T, C> {
    static constexpr const char* name = "Queue";
    static const C& contents(const queue<T, C>& value) { return value.*&Container::c; }
};
template <class T, class A> struct Container<deque<T, A>> {
    static constexpr const char* name = "Deque";
    static const deque<T, A>& contents(const deque<T, A>& value) { return value; }
};

template <class T> string json(const T& value, int depth = 0) {
    using U = remove_cvref_t<T>;
    if (depth > 7) return "null";
    if constexpr (is_same_v<U, string>) return quote(value);
    else if constexpr (is_same_v<U, bool>) return value ? "true" : "false";
    else if constexpr (is_same_v<U, char>) {
        unsigned char ch = value;
        return ch >= 32 && ch < 127 ? quote(string(1, value)) : to_string(ch);
    }
    else if constexpr (is_integral_v<U>) return to_string(value);
    else if constexpr (is_floating_point_v<U>) {
        if (!isfinite(value)) return quote(value > 0 ? "Infinity" : "-Infinity");
        ostringstream out;
        out << setprecision(17) << value;
        return out.str();
    } else if constexpr (requires { value.to_string(); }) return quote(value.to_string());
    else if constexpr (requires { bool(value.has_value()); *value; }) {
        return value ? json(*value, depth + 1) : "null";
    } else if constexpr (is_pointer_v<U>) {
        if constexpr (Node<remove_pointer_t<U>>) {
            if (value) return "{\"node\":" + link(value) + ",\"value\":" + to_string(value->val) + '}';
        }
        return "null";
    } else if constexpr (Container<U>::name && !requires { value.begin(); })
        return json(Container<U>::contents(value), depth);
    else if constexpr (requires { value.first; value.second; })
        return '[' + json(value.first, depth + 1) + ',' + json(value.second, depth + 1) + ']';
    else if constexpr (requires { tuple_size<U>::value; } && !requires { begin(value); }) {
        return apply([depth](const auto&... fields) { return join({json(fields, depth + 1)...}); }, value);
    }
    else if constexpr (requires { begin(value); end(value); }) {
        vector<string> items;
        size_t limit = depth ? 64 : 300000;
        for (const auto& item : value) {
            if (items.size() == limit) {
                items.push_back("\"…\"");
                break;
            }
            if constexpr (is_same_v<U, vector<bool>>) items.push_back(json(bool(item), depth + 1));
            else {
                auto element = json(item, depth + 1);
                items.push_back(element.empty() ? "null" : move(element));
            }
        }
        if constexpr (requires { typename U::key_type; }) {
            sort(items.begin(), items.end());
            return string(requires { typename U::mapped_type; } ? "{\"map\":" : "{\"set\":")
                + join(items) + '}';
        }
        return join(items);
    }
    return {};
}

inline vector<string> frames;
inline int event = 0, depth = 0, stride = 1;
inline bool enabled = true;
struct Scope {
    Scope() { ++depth; }
    ~Scope() { --depth; }
};

inline void reset(bool traced) {
    enabled = traced;
    event = 0;
    stride = 1;
    frames.clear();
    ids.clear();
    nodes.clear();
}

struct Snapshot {
    vector<string> vars, structures;
    string trie;
    size_t trieSize = 0;
    template <class T> void add(const char* name, const T& value) {
        using U = remove_cvref_t<T>;
        using V = remove_pointer_t<U>;
        if constexpr (TrieAccess::supported<V>) {
            const V* root = [&]() {
                if constexpr (is_pointer_v<U>) return value;
                else return &value;
            }();
            if (root) {
                string candidate = TrieAccess::tree(root);
                if (candidate.size() > trieSize) {
                    trieSize = candidate.size();
                    trie = move(candidate);
                }
            }
        } else {
            auto data = json(value, 1);
            if (!data.empty()) vars.push_back(quote(name) + ':' + data);
            if constexpr (Container<U>::name != nullptr)
                if (none_of(structures.begin(), structures.end(), [](const string& item) {
                    return item.starts_with(quote(Container<U>::name) + ':');
                })) structures.push_back(quote(Container<U>::name) + ':' + data);
        }
    }
};

template <class F> void frame(int line, int column, const char* phase, F&& capture) {
    if (!enabled) return;
    if (++event > 650000) throw runtime_error("C++ trace exceeds the step limit");
    if ((event - 1) % stride) return;
    if (frames.size() >= 220) {
        for (size_t i = 1; i < frames.size() / 2; ++i) frames[i] = move(frames[i * 2]);
        frames.resize(frames.size() / 2);
        stride *= 2;
        if ((event - 1) % stride) return;
    }
    Snapshot snap;
    capture(snap);
    vector<string> links;
    for (size_t i = 0; i < nodes.size() && i < 96; ++i) {
        auto read = nodes[i]; // Discovering a neighbor can grow nodes.
        links.push_back(read());
    }
    frames.push_back("{\"line\":" + to_string(line) + ",\"column\":" + to_string(column) +
        ",\"depth\":" + to_string(depth) + ",\"event\":" + to_string(event) +
        ",\"phase\":" + quote(phase) + ",\"vars\":" + join(snap.vars, '{', '}') +
        ",\"structures\":" + join(snap.structures, '{', '}') + ",\"nodes\":" + join(links) +
        ",\"trie\":" + (snap.trie.empty() ? "null" : snap.trie) + '}');
}

template <class T> vector<T*> makeList(const vector<int>& values) {
    vector<T*> seq;
    for (int v : values) {
        auto node = new T(v);
        id(node);
        if (!seq.empty()) seq.back()->next = node;
        seq.push_back(node);
    }
    return seq;
}
template <class T> T* head(const vector<T*>& nodes) {
    return nodes.empty() ? nullptr : nodes.front();
}
template <class T> T* makeTree(const vector<optional<int>>& values) {
    if (values.empty() || !values[0]) return nullptr;
    auto root = new T(*values[0]);
    id(root);
    vector<T*> queue{root};
    size_t i = 1;
    for (size_t p = 0; p < queue.size() && i < values.size(); ++p) {
        for (auto slot : {&queue[p]->left, &queue[p]->right}) {
            if (i < values.size() && values[i]) {
                *slot = new T(*values[i]);
                id(*slot);
                queue.push_back(*slot);
            }
            ++i;
        }
    }
    return root;
}
template <class T> T* findValue(T* root, int value) {
    if (!root || root->val == value) return root;
    if (auto found = findValue(root->left, value)) return found;
    return findValue(root->right, value);
}
template <class T> vector<T*> listNodes(T* node) {
    vector<T*> result;
    unordered_set<T*> seen;
    while (node) {
        if (!seen.insert(node).second) throw runtime_error("Unexpected cycle in list output");
        result.push_back(node);
        node = node->next;
    }
    return result;
}
template <class T> string listOutput(T* head) {
    vector<int> values;
    for (auto node : listNodes(head)) values.push_back(node->val);
    return json(values);
}
template <class T> string randomListOutput(T* head) {
    const auto seq = listNodes(head);
    vector<string> result;
    for (auto node : seq) {
        auto position = find(seq.begin(), seq.end(), node->random);
        if (node->random && position == seq.end()) throw runtime_error("Random link leaves output");
        result.push_back("[" + json(node->val) + ',' +
            (node->random ? to_string(position - seq.begin()) : "null") + ']');
    }
    return join(result);
}
template <class T> string treeOutput(T* root) {
    vector<T*> queue{root};
    vector<optional<int>> values;
    for (size_t i = 0; i < queue.size(); ++i) {
        auto node = queue[i];
        values.push_back(node ? optional<int>(node->val) : nullopt);
        if (node) {
            queue.push_back(node->left);
            queue.push_back(node->right);
        }
    }
    while (!values.empty() && !values.back()) values.pop_back();
    return json(values);
}
template <class T> string nextOutput(T* root) {
    vector<string> values;
    for (auto level = root; level; level = level->left) {
        unordered_set<T*> seen;
        for (auto node = level; node; node = node->next) {
            if (!seen.insert(node).second) throw runtime_error("Unexpected cycle in level output");
            values.push_back(json(node->val));
        }
        values.push_back("\"#\"");
    }
    return join(values);
}
}

