// | **Hook**                   | **Purpose**                                    | **When to Use**                          | **Example**                                            |
// | -------------------------- | ---------------------------------------------- | ---------------------------------------- | ------------------------------------------------------ |
// | **`useState`**             | Store local state in a component               | Counter, form input, toggles             | `const [count, setCount] = useState(0)`                |
// | **`useEffect`**            | Side effects (fetching, subscriptions, timers) | Fetch API data, run code on mount/update | `useEffect(() => { fetchData(); }, [])`                |
// | **`useContext`**           | Access values from React Context               | Global state (theme, user, language)     | `const theme = useContext(ThemeContext)`               |
// | **`useRef`**               | Keep mutable values / reference DOM elements   | Access `<input>`, store previous value   | `const inputRef = useRef(null)`                        |
// | **`useMemo`**              | Cache computed values                          | Expensive calculations                   | `const result = useMemo(() => calc(data), [data])`     |
// | **`useCallback`**          | Cache functions                                | Prevent re-rendering child components    | `const fn = useCallback(() => doSomething(), [dep])`   |
// | **`useReducer`**           | Manage complex state logic                     | When state updates depend on actions     | `const [state, dispatch] = useReducer(reducer, init)`  |
// | **`useLayoutEffect`**      | Like `useEffect` but sync after DOM paint      | Measure DOM size, animations             | `useLayoutEffect(() => { ... })`                       |
// | **`useImperativeHandle`**  | Customize ref exposed by child component       | When parent needs control of child       | `useImperativeHandle(ref, () => ({ focus }))`          |
// | **`useDebugValue`**        | Debugging custom hooks                         | Add labels in React DevTools             | `useDebugValue(state ? "On" : "Off")`                  |
// | **`useTransition`**        | Mark state updates as non-urgent               | Smooth UI updates while fetching         | `const [isPending, startTransition] = useTransition()` |
// | **`useDeferredValue`**     | Defer a value until less urgent                | Search input (typing delay)              | `const deferred = useDeferredValue(value)`             |
// | **`useId`**                | Generate unique IDs                            | Accessibility, form labels               | `id={useId()}`                                         |
// | **`useSyncExternalStore`** | Subscribe to external state (Redux, etc.)      | For libraries needing consistent updates | `useSyncExternalStore(subscribe, getSnapshot)`         |
// | **`useInsertionEffect`**   | Inject styles before render                    | CSS-in-JS libraries                      | `useInsertionEffect(() => { ... })`                    |
