import { Section } from '../types';

export const reactSection: Section = {
    id: "react",
    title: "React / Frontend",
    phase: 1,
    phaseLabel: "Phase 1 - Essential Foundation",
    description: "React fundamentals, hooks, state management, performance, and modern frontend development.",
    topics: [
      "React fundamentals", "Components", "Props and state", "JSX",
      "Hooks", "useState", "useEffect", "useContext",
      "Performance", "memo", "useMemo", "useCallback",
      "State management", "Redux", "Context API", "Zustand",
      "Testing", "Jest", "React Testing Library", "E2E testing",
      "Modern React", "Concurrent features", "Server components", "Next.js"
    ],
    content: `# React / Frontend

## 1. React Basics

### What is React?

**React**: JavaScript library for building user interfaces.

**Key concepts**:
- **Components**: Reusable UI building blocks
- **Virtual DOM**: Efficient UI updates
- **Unidirectional data flow**: Data flows down
- **Declarative**: Describe what you want

### Component Types

**Functional components**: Preferred approach
\`\`\`tsx
function Welcome({ name }: { name: string }) {
  return <h1>Hello, {name}!</h1>;
}
\`\`\`

**Class components**: Legacy approach
\`\`\`tsx
class Welcome extends React.Component<{ name: string }> {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}
\`\`\`

### Props vs State

**Props**: Read-only data from parent
- Immutable
- Flow down
- Configure component

**State**: Component's internal data
- Mutable
- Triggers re-render
- Local to component

**Example**:
\`\`\`tsx
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
\`\`\`

**Key difference**: Props flow down, state is local.

## 2. JSX

### What is JSX?

**JSX**: JavaScript XML syntax extension.

\`\`\`tsx
const element = <h1>Hello, world!</h1>;
\`\`\`

**Compiles to**:
\`\`\`tsx
const element = React.createElement('h1', null, 'Hello, world!');
\`\`\`

**Benefits**: Readable, type-safe, prevents XSS.

### JSX Rules

**Single parent**: Must have one root element
\`\`\`tsx
// Good
<div>
  <h1>Title</h1>
  <p>Content</p>
</div>

// Good (Fragment)
<>
  <h1>Title</h1>
  <p>Content</p>
</>
\`\`\`

**JavaScript expressions**: Use curly braces
\`\`\`tsx
const name = "John";
const element = <h1>Hello, {name}!</h1>;
\`\`\`

**Attribute naming**: camelCase
\`\`\`tsx
<img src={imageSrc} alt={imageAlt} />
<div className="container" />
\`\`\`

## 3. Rendering

### What Causes Re-render?

1. **State change**: \`setState\`
2. **Props change**: Parent re-renders
3. **Context change**: Context value updates
4. **Parent re-renders**: Child re-renders by default

### Reconciliation Process

**Virtual DOM**: Lightweight representation
- **Diff algorithm**: Efficient comparison
- **Minimal updates**: Only changed elements
- **Batch updates**: Group multiple changes

## 4. Hooks

### What are Hooks?

**Hooks**: Functions to use React features in functional components.

**Rules**:
1. **Only call at top level** (not in loops, conditions)
2. **Only call in React functions** (components, custom hooks)

### useState

**useState**: Add state to functional component.

\`\`\`tsx
const [count, setCount] = useState(0);

// Update
setCount(count + 1);

// Functional update (safer)
setCount(prev => prev + 1);
\`\`\`

### useEffect

**useEffect**: Run side effects after render.

\`\`\`tsx
useEffect(() => {
  // Effect
  document.title = \`Count: \${count}\`;
  
  // Cleanup (optional)
  return () => {
    document.title = 'App';
  };
}, [count]); // Dependency array
\`\`\`

**Dependency array**:
- **Empty []**: Run once (mount)
- **[deps]**: Run when dependencies change
- **No array**: Run every render

### Custom Hooks

**Custom hook**: Reusable stateful logic.

\`\`\`tsx
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(initialValue);
  
  return { count, increment, decrement, reset };
}

// Usage
function Counter() {
  const { count, increment, decrement, reset } = useCounter();
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
\`\`\`

## 5. Performance

### React.memo

**React.memo**: Prevent re-render for same props.

\`\`\`tsx
const ExpensiveComponent = React.memo(({ data }) => {
  return <div>{data}</div>;
});
\`\`\`

### useMemo

**useMemo**: Cache expensive calculations.

\`\`\`tsx
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);
\`\`\`

### useCallback

**useCallback**: Cache function references.

\`\`\`tsx
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
\`\`\`

### When to Use

**useMemo**: Expensive calculations
- **Filtering large arrays**
- **Complex computations**
- **Derived data**

**useCallback**: Function props
- **Event handlers**
- **Callback props**
- **Dependency arrays**

## 6. Context API

### What is Context?

**Context**: Share data between components without prop drilling.

### Creating Context

\`\`\`tsx
// Create context
const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {}
});

// Provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
\`\`\`

### Using Context

\`\`\`tsx
function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  return (
    <button 
      onClick={toggleTheme}
      style={{ background: theme === 'light' ? '#fff' : '#333' }}
    >
      Toggle Theme
    </button>
  );
}
\`\`\`

### Context Best Practices

**When to use**:
- **Global state**: Theme, user authentication
- **Deeply nested**: Avoid prop drilling
- **Infrequent updates**: Performance considerations

**When not to use**:
- **Local state**: Keep in component
- **Frequent updates**: Use state management
- **Complex state**: Use dedicated library

## 7. State Management

### Redux

**Redux**: Predictable state container.

**Core concepts**:
- **Store**: Single source of truth
- **Actions**: Describe changes
- **Reducers**: Update state
- **Middleware**: Side effects

**Modern Redux (Redux Toolkit)**:
\`\`\`tsx
import { createSlice, configureStore } from '@reduxjs/toolkit';

// Slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    }
  }
});

// Store
const store = configureStore({
  reducer: {
    counter: counterSlice.reducer
  }
});

// Usage in component
function Counter() {
  const count = useSelector(state => state.counter.value);
  const dispatch = useDispatch();
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(counterSlice.actions.increment())}>
        +
      </button>
    </div>
  );
}
\`\`\`

### Zustand

**Zustand**: Minimal state management.

\`\`\`tsx
import { create } from 'zustand';

// Store
const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}));

// Usage
function Counter() {
  const { count, increment, decrement } = useCounterStore();
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}
\`\`\`

### Choosing State Management

**Context API**: Simple global state
- **Theme**: Light/dark mode
- **Authentication**: User login state
- **Settings**: User preferences

**Redux**: Complex state logic
- **Large applications**: Multiple features
- **Complex interactions**: Many state changes
- **Time travel**: Debugging state changes

**Zustand**: Minimal approach
- **Small to medium apps**: Simple state
- **Performance**: Minimal re-renders
- **Learning curve**: Easy to learn

## 8. Testing

### Jest and React Testing Library

**Jest**: JavaScript testing framework
**React Testing Library**: Test React components

**Setup**:
\`\`\`tsx
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Counter from './Counter';

test('renders counter with initial value 0', () => {
  render(<Counter />);
  expect(screen.getByText('Count: 0')).toBeInTheDocument();
});

test('increments count when button clicked', () => {
  render(<Counter />);
  const button = screen.getByText('+');
  fireEvent.click(button);
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
\`\`\`

### Testing Best Practices

**What to test**:
- **User interactions**: Clicks, form submissions
- **Component rendering**: Correct output
- **State changes**: Updates based on actions
- **Error states**: Edge cases

**What not to test**:
- **Implementation details**: Internal state
- **React internals**: Re-rendering behavior
- **Third-party code**: Libraries, APIs

### E2E Testing

**Cypress**: End-to-end testing framework.

\`\`\`typescript
describe('Counter E2E', () => {
  it('should increment count', () => {
    cy.visit('/');
    cy.get('[data-testid="counter"]').should('contain', '0');
    cy.get('[data-testid="increment"]').click();
    cy.get('[data-testid="counter"]').should('contain', '1');
  });
});
\`\`\`

## 9. Modern React Features

### Concurrent Features

**Concurrent React**: Handle multiple versions of UI simultaneously.

**useTransition**: Non-urgent updates
\`\`\`tsx
const [isPending, startTransition] = useTransition();

function handleSearch(query) {
  startTransition(() => {
    setSearchQuery(query);
  });
}
\`\`\`

**useDeferredValue**: Defer updates
\`\`\`tsx
const deferredQuery = useDeferredValue(query);
\`\`\`

### Server Components

**Server Components**: Run on server, no client-side JavaScript.

**Benefits**:
- **Performance**: No client-side code
- **Bundle size**: Smaller bundles
- **Direct access**: Server resources
- **Security**: Sensitive data stays on server

### Suspense

**Suspense**: Handle async operations.

\`\`\`tsx
function App() {
  return (
    <Suspense fallback={<Loading />}>
      <AsyncComponent />
    </Suspense>
  );
}
\`\`\`

## 10. Performance Optimization

### Code Splitting

**Dynamic imports**: Load code on demand.

\`\`\`tsx
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <LazyComponent />
    </Suspense>
  );
}
\`\`\`

### Virtualization

**React Window**: Render large lists efficiently.

\`\`\`tsx
import { FixedSizeList as List } from 'react-window';

function BigList() {
  return (
    <List
      height={500}
      itemCount={10000}
      itemSize={35}
      itemData={data}
    >
      {({ index, style, data }) => (
        <div style={style}>
          Row {index}: {data[index]}
        </div>
      )}
    </List>
  );
}
\`\`\`

### Bundle Optimization

**Webpack optimization**:
- **Tree shaking**: Remove unused code
- **Code splitting**: Separate bundles
- **Lazy loading**: Load on demand
- **Minification**: Reduce bundle size

## 11. Common Patterns

### Higher-Order Components

**HOC**: Function that takes component and returns component.

\`\`\`tsx
function withAuth(WrappedComponent) {
  return function AuthenticatedComponent(props) {
    const { isAuthenticated } = useAuth();
    
    if (!isAuthenticated) {
      return <div>Please login</div>;
    }
    
    return <WrappedComponent {...props} />;
  };
}

// Usage
const ProtectedComponent = withAuth(MyComponent);
\`\`\`

### Render Props

**Render props**: Use function prop to share code.

\`\`\`tsx
function DataProvider({ children, fetchData }) {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetchData().then(setData);
  }, [fetchData]);
  
  return children(data);
}

// Usage
<DataProvider fetchData={fetchUserData}>
  {(data) => <UserProfile data={data} />}
</DataProvider>
\`\`\`

### Compound Components

**Compound components**: Multiple components working together.

\`\`\`tsx
function Tabs({ children }) {
  const [activeTab, setActiveTab] = useState(0);
  
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </TabsContext.Provider>
  );
}

Tabs.Tab = function Tab({ children, index }) {
  const { activeTab, setActiveTab } = useContext(TabsContext);
  
  return (
    <button
      onClick={() => setActiveTab(index)}
      style={{ fontWeight: activeTab === index ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  );
};

Tabs.Panel = function Panel({ children, index }) {
  const { activeTab } = useContext(TabsContext);
  
  return activeTab === index ? <div>{children}</div> : null;
};

// Usage
<Tabs>
  <Tabs.Tab index={0}>Tab 1</Tabs.Tab>
  <Tabs.Panel index={0}>Content 1</Tabs.Panel>
  <Tabs.Tab index={1}>Tab 2</Tabs.Tab>
  <Tabs.Panel index={1}>Content 2</Tabs.Panel>
</Tabs>
\`\`\`

## 12. Best Practices

### Component Design

**Single responsibility**: One purpose per component
- **Presentation**: Display data
- **Logic**: Handle state
- **Container**: Connect to data

**Props interface**: Clear contract
\`\`\`tsx
interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (userId: string) => void;
  variant?: 'default' | 'compact';
}
\`\`\`

### State Management

**Local state**: Component-specific data
- **Form inputs**: User input
- **UI state**: Loading, error states
- **Temporary data**: Filters, sorting

**Global state**: Shared across components
- **User authentication**: Login state
- **Application settings**: Theme, language
- **Data caching**: API responses

### Performance

**Memoization**: Prevent unnecessary re-renders
- **React.memo**: Component memoization
- **useMemo**: Value memoization
- **useCallback**: Function memoization

**Lazy loading**: Load code on demand
- **Route-based**: Page components
- **Component-based**: Heavy components
- **Feature-based**: Optional features

### Accessibility

**Semantic HTML**: Use appropriate elements
- **Buttons**: <button> not <div>
- **Forms**: <form>, <label>
- **Navigation**: <nav>, <ul>, <li>

**ARIA attributes**: Screen reader support
- **aria-label**: Descriptive labels
- **aria-expanded**: State indicators
- **role**: Element purpose

### Error Handling

**Error boundaries**: Catch component errors

\`\`\`tsx
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    
    return this.props.children;
  }
}
\`\`\`

## 13. Real-World Examples

### E-commerce Product Card

\`\`\`tsx
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

function ProductCard({ product, onAddToCart, onQuickView }: ProductCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  
  const handleAddToCart = useCallback(async () => {
    setIsLoading(true);
    try {
      await onAddToCart(product);
    } finally {
      setIsLoading(false);
    }
  }, [product, onAddToCart]);
  
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price}</p>
      <div className="actions">
        <button onClick={handleAddToCart} disabled={isLoading}>
          {isLoading ? 'Adding...' : 'Add to Cart'}
        </button>
        <button onClick={() => onQuickView(product)}>
          Quick View
        </button>
      </div>
    </div>
  );
}
\`\`\`

### Search Component

\`\`\`tsx
function SearchComponent() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const debouncedQuery = useMemo(
    () => debounce(query, 300),
    [query]
  );
  
  useEffect(() => {
    if (debouncedQuery) {
      setIsLoading(true);
      searchProducts(debouncedQuery)
        .then(setResults)
        .finally(() => setIsLoading(false));
    } else {
      setResults([]);
    }
  }, [debouncedQuery]);
  
  return (
    <div className="search">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
      />
      {isLoading && <div>Searching...</div>}
      <ul>
        {results.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}
\`\`\`

### Data Table

\`\`\`tsx
function DataTable({ data, columns }) {
  const [sortConfig, setSortConfig] = useState(null);
  const [filters, setFilters] = useState({});
  
  const sortedData = useMemo(() => {
    if (!sortConfig) return data;
    
    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);
  
  const filteredData = useMemo(() => {
    return sortedData.filter((item) => {
      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        return item[key].toString().toLowerCase().includes(value.toLowerCase());
      });
    });
  }, [sortedData, filters]);
  
  const handleSort = (key) => {
    setSortConfig((current) => {
      if (current?.key === key) {
        return { key, direction: current.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  };
  
  return (
    <div className="data-table">
      <div className="filters">
        {columns.map((column) => (
          <input
            key={column.key}
            type="text"
            placeholder={\`Filter by \${column.label}\`}
            onChange={(e) => setFilters((prev) => ({
              ...prev,
              [column.key]: e.target.value
            }))}
          />
        ))}
      </div>
      
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                onClick={() => handleSort(column.key)}
                style={{ cursor: 'pointer' }}
              >
                {column.label}
                {sortConfig?.key === column.key && (
                  <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredData.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key}>{row[column.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
\`\`\`

## 14. Future Trends

### React Server Components

**Server components**: Run exclusively on server
- **No client-side JavaScript**: Better performance
- **Direct database access**: No API layer needed
- **Code sharing**: Same components on server and client

### React 18+ Features

**Concurrent rendering**: Better user experience
- **Suspense**: Better loading states
- **Transitions**: Non-blocking updates
- **Deferred values**: Prioritize updates

### Ecosystem Evolution

**Build tools**:
- **Vite**: Fast development server
- **Next.js**: Full-stack framework
- **Remix**: Web-focused framework

**State management**:
- **Zustand**: Minimal state
- **Jotai**: Atomic state
- **Valtio**: Proxy-based state

## Summary

React provides powerful tools for building modern web applications. Understanding these concepts enables you to:

- Build reusable components
- Manage application state
- Optimize performance
- Test effectively
- Create accessible interfaces

The key is to understand not just the API but the patterns and best practices that make React applications successful.

## 16. Advanced Architecture

### Scalable React Architecture

**Application structure**:
- **Feature-based organization**: Group by functionality
- **Shared components**: Reusable UI elements
- **Utility modules**: Helper functions
- **Service layers**: Business logic separation

**State management patterns**:
- **Local state**: Component-level state
- **Global state**: Application-wide state
- **Server state**: Remote data management
- **URL state**: Navigation and routing

**Architecture principles**:
- **Single responsibility**: Each component has one purpose
- **Composition over inheritance**: Build complex UIs from simple parts
- **Unidirectional data flow**: Props down, events up
- **Separation of concerns**: UI vs business logic

### Complex State Management

**State management strategies**:
- **Context API**: For medium complexity
- **Redux Toolkit**: For complex applications
- **Zustand**: Lightweight alternative
- **Recoil**: Facebook's state management

**State patterns**:
- **Optimistic updates**: Assume success, rollback on failure
- **Local caching**: Store frequently accessed data
- **Pagination**: Handle large datasets
- **Real-time updates**: WebSocket integration

**Best practices**:
- **Normalize state**: Flat data structure
- **Derive data**: Compute values instead of storing
- **Batch updates**: Group state changes
- **Error boundaries**: Handle state errors gracefully

### Micro-Frontends Implementation

**Micro-frontend patterns**:
- **Module federation**: Webpack 5 feature
- **Single-spa**: Multiple frameworks on one page
- **IFrame isolation**: Separate execution contexts
- **Web components**: Framework-agnostic components

**Communication strategies**:
- **Custom events**: Cross-iframe communication
- **Shared state**: Global state management
- **Event bus**: Decoupled communication
- **API integration**: Shared backend services

**Implementation considerations**:
- **Bundle splitting**: Independent deployments
- **Shared dependencies**: Avoid duplication
- **Routing**: Client-side navigation
- **Styling**: CSS isolation strategies

## 17. Advanced Performance

### Large Application Performance

**Performance optimization strategies**:
- **Code splitting**: Load code on demand
- **Lazy loading**: Components and routes
- **Memoization**: Cache expensive computations
- **Virtualization**: Handle large lists

**Bundle optimization**:
- **Tree shaking**: Remove unused code
- **Minification**: Reduce bundle size
- **Compression**: Gzip/Brotli compression
- **CDN delivery**: Edge caching

**Runtime optimization**:
- **React.memo**: Prevent unnecessary re-renders
- **useMemo**: Cache computed values
- **useCallback**: Cache function references
- **Profiling**: Identify performance bottlenecks

### Memory Leak Prevention

**Common memory leaks**:
- **Event listeners**: Not cleaned up
- **Timers/intervals**: Not cleared
- **Subscriptions**: Not unsubscribed
- **Closures**: Retaining references

**Prevention strategies**:
- **Cleanup functions**: useEffect return functions
- **AbortController**: Cancel fetch requests
- **Weak references**: For large objects
- **Memory profiling**: Monitor usage patterns

**Detection tools**:
- **React DevTools**: Component profiling
- **Chrome DevTools**: Memory analysis
- **React Query**: DevTools for state
- **Bundle analyzer**: Package size analysis

### Virtual Scrolling Implementation

**Virtual scrolling concepts**:
- **Windowing**: Render only visible items
- **Dynamic height**: Variable item sizes
- **Buffering**: Pre-render adjacent items
- **Performance**: Handle thousands of items

**Implementation approaches**:
- **react-window**: Popular library
- **react-virtualized**: Feature-rich alternative
- **Custom implementation**: Full control
- **Intersection Observer**: Native browser API

**Optimization techniques**:
- **Item caching**: Reuse DOM elements
- **Smooth scrolling**: User experience
- **Dynamic sizing**: Handle content changes
- **Accessibility**: Screen reader support

## 18. Advanced Testing

### Complex Component Testing

**Testing strategies**:
- **Unit tests**: Individual component testing
- **Integration tests**: Component interactions
- **E2E tests**: Full user flows
- **Visual testing**: UI regression testing

**Complex scenarios**:
- **Async operations**: Promises and timers
- **API mocking**: Service simulation
- **Error handling**: Edge cases
- **User interactions**: Events and gestures

**Testing tools**:
- **Jest**: Test runner and assertions
- **React Testing Library**: Component testing
- **Cypress**: E2E testing
- **Storybook**: Component documentation

### Hook Testing

**Hook testing patterns**:
- **renderHook**: Test custom hooks
- **act()**: Handle state updates
- **Async testing**: Promise handling
- **Error testing**: Exception scenarios

**Testing considerations**:
- **Dependency injection**: Mock external dependencies
- **State changes**: Test hook behavior
- **Cleanup**: Test effect cleanup
- **Performance**: Hook efficiency

**Common patterns**:
- **Custom render**: Test-specific setup
- **Mock providers**: Context testing
- **Timer mocking**: setTimeout/setInterval
- **Event testing**: User interactions

### Real API Testing

**API integration testing**:
- **Mock Service Worker**: API mocking
- **MSW**: Request/response interception
- **Cypress Network**: Real API testing
- **Test data**: Fixtures and factories

**Testing strategies**:
- **Contract testing**: API compatibility
- **Load testing**: Performance under load
- **Error testing**: Failure scenarios
- **Data validation**: Response verification

**Implementation approaches**:
- **Test environments**: Staging vs production
- **API fixtures**: Consistent test data
- **Authentication**: Login flows
- **Rate limiting**: API throttling

## 19. Advanced Modern React

### Server Components Production

**Server Components benefits**:
- **Zero client-side JavaScript**: Reduced bundle size
- **Direct data access**: Database queries in components
- **Security**: Sensitive code stays server-side
- **SEO**: Better search engine optimization

**Implementation patterns**:
- **Mixed rendering**: Server + client components
- **Streaming**: Progressive rendering
- **Data fetching**: Server-side data access
- **Error boundaries**: Server error handling

**Migration strategies**:
- **Gradual adoption**: Component by component
- **Data layer**: Separate concerns
- **Build optimization**: RSC support
- **Testing**: Server component testing

### Concurrent Features Implementation

**Concurrent React features**:
- **Suspense**: Loading states
- **startTransition**: Non-urgent updates
- **useDeferredValue**: Defer expensive updates
- **useTransition**: State transition management

**Implementation patterns**:
- **Loading states**: Skeleton screens
- **Error boundaries**: Graceful error handling
- **Progressive enhancement**: Fallback UIs
- **Performance optimization**: Smooth interactions

**Best practices**:
- **User experience**: Smooth interactions
- **Error handling**: Graceful degradation
- **Performance**: Responsive UI
- **Accessibility**: Loading announcements

### Class to Hooks Migration

**Migration strategies**:
- **Gradual conversion**: Component by component
- **State management**: useState for state
- **Lifecycle**: useEffect for lifecycle
- **Context**: useContext for context

**Common patterns**:
- **setState → useState**: State management
- **componentDidMount → useEffect**: Mount effects
- **componentDidUpdate → useEffect**: Update effects
- **componentWillUnmount → useEffect**: Cleanup

**Migration considerations**:
- **Testing**: Update test strategies
- **Performance**: Hook re-renders
- **Dependencies**: Effect dependencies
- **Error handling**: Error boundaries

## 20. Advanced Ecosystem

### Backend Integration

**Integration patterns**:
- **REST APIs**: Fetch and Axios
- **GraphQL**: Apollo and Relay
- **WebSockets**: Real-time communication
- **Server-sent events**: One-way updates

**Data fetching strategies**:
- **React Query**: Server state management
- **SWR**: Data revalidation
- **Apollo Client**: GraphQL integration
- **Custom hooks**: Encapsulate API logic

**Authentication patterns**:
- **JWT tokens**: Local storage management
- **OAuth flows**: Third-party authentication
- **Session management**: Cookie-based auth
- **Protected routes**: Route guards

### Full-Stack Applications

**Full-stack architecture**:
- **Next.js**: React framework
- ** Remix**: Web framework
- **Gatsby**: Static site generator
- **Express**: Custom backend

**Deployment strategies**:
- **Vercel**: Next.js hosting
- **Netlify**: Static site hosting
- **AWS**: Cloud infrastructure
- **Docker**: Container deployment

**Development workflow**:
- **Monorepo**: Shared codebase
- **TypeScript**: Type safety
- **ESLint/Prettier**: Code quality
- **CI/CD**: Automated deployment

### Real-Time Updates

**Real-time patterns**:
- **WebSockets**: Bidirectional communication
- **Server-sent events**: One-way updates
- **WebRTC**: Peer-to-peer communication
- **Push notifications**: Browser notifications

**Implementation approaches**:
- **Socket.IO**: WebSocket library
- **Pusher**: Real-time service
- **Firebase**: Real-time database
- **Custom WebSocket**: Native implementation

**Use cases**:
- **Chat applications**: Instant messaging
- **Collaboration**: Real-time editing
- **Notifications**: Live updates
- **Dashboards**: Real-time data

## 21. Advanced Security

### Application Security

**Security best practices**:
- **Input validation**: Sanitize user input
- **XSS prevention**: Content Security Policy
- **CSRF protection**: Anti-CSRF tokens
- **Authentication**: Secure login flows

**Data protection**:
- **Sensitive data**: Avoid client-side storage
- **Encryption**: Data in transit
- **API security**: Authentication and authorization
- **Privacy**: GDPR compliance

**Security tools**:
- **Helmet**: Security headers
- **DOMPurify**: XSS prevention
- **bcrypt**: Password hashing
- **JWT**: Secure tokens

### Authentication and Authorization

**Authentication patterns**:
- **JWT tokens**: Stateless authentication
- **Session storage**: Server-side sessions
- **OAuth 2.0**: Third-party authentication
- **Multi-factor**: Enhanced security

**Authorization strategies**:
- **Role-based access**: RBAC implementation
- **Permission checks**: Component-level guards
- **Route protection**: Secure navigation
- **API security**: Endpoint protection

**Implementation considerations**:
- **Token refresh**: Automatic renewal
- **Logout handling**: Clear authentication
- **Error handling**: Authentication failures
- **User experience**: Seamless auth flows

### XSS Prevention

**XSS attack vectors**:
- **Stored XSS**: Malicious content in database
- **Reflected XSS**: Malicious URLs
- **DOM-based XSS**: Client-side attacks
- **Self-XSS**: Social engineering

**Prevention strategies**:
- **Input validation**: Sanitize all inputs
- **Output encoding**: Escape dynamic content
- **Content Security Policy**: Restrict scripts
- **HttpOnly cookies**: Prevent theft

**React-specific protections**:
- **JSX auto-escaping**: Built-in protection
- **dangerouslySetInnerHTML**: Use with caution
- **DOMPurify**: Sanitize HTML
- **Security audits**: Regular reviews

## 22. Advanced Deployment

### Production Deployment

**Deployment strategies**:
- **Static hosting**: Vercel, Netlify
- **Server hosting**: AWS, Google Cloud
- **Container deployment**: Docker, Kubernetes
- **CDN deployment**: Edge delivery

**Build optimization**:
- **Bundle analysis**: Identify large packages
- **Code splitting**: Reduce initial load
- **Tree shaking**: Remove unused code
- **Asset optimization**: Images and fonts

**Performance monitoring**:
- **Core Web Vitals**: User experience metrics
- **Error tracking**: Sentry integration
- **Performance monitoring**: Lighthouse CI
- **Analytics**: User behavior tracking

### CI/CD Implementation

**CI/CD pipeline**:
- **Automated testing**: Test on every commit
- **Build verification**: Ensure build success
- **Deployment automation**: Zero-downtime deployment
- **Rollback capability**: Quick recovery

**Implementation tools**:
- **GitHub Actions**: Workflow automation
- **Jenkins**: Custom pipelines
- **GitLab CI**: Integrated CI/CD
- **CircleCI**: Cloud-based CI/CD

**Best practices**:
- **Environment management**: Multiple environments
- **Secret management**: Secure credentials
- **Monitoring**: Deployment health
- **Documentation**: Process documentation`,
    questions: [
      // React Basics
      { id: "react-1", text: "What is React?", difficulty: "easy" },
      { id: "react-2", text: "What's the difference between functional and class components?", difficulty: "easy" },
      { id: "react-3", text: "What's the difference between props and state?", difficulty: "easy" },
      
      // JSX
      { id: "react-4", text: "What is JSX and how does it work?", difficulty: "easy" },
      { id: "react-5", text: "What are JSX rules and best practices?", difficulty: "medium" },
      
      // Rendering
      { id: "react-6", text: "What causes React components to re-render?", difficulty: "medium" },
      { id: "react-7", text: "How does React's reconciliation process work?", difficulty: "medium" },
      
      // Hooks
      { id: "react-8", text: "What are React Hooks and their rules?", difficulty: "easy" },
      { id: "react-9", text: "How does useState work?", difficulty: "easy" },
      { id: "react-10", text: "How does useEffect work?", difficulty: "medium" },
      { id: "react-11", text: "How do you create custom hooks?", difficulty: "medium" },
      
      // Performance
      { id: "react-12", text: "How do you optimize React performance?", difficulty: "medium" },
      { id: "react-13", text: "When would you use React.memo?", difficulty: "medium" },
      { id: "react-14", text: "What's the difference between useMemo and useCallback?", difficulty: "medium" },
      
      // Context
      { id: "react-15", text: "What is the Context API and when should you use it?", difficulty: "medium" },
      { id: "react-16", text: "How do you create and use React context?", difficulty: "medium" },
      { id: "react-17", text: "What are Context API best practices?", difficulty: "hard" },
      
      // State Management
      { id: "react-18", text: "What are different state management approaches in React?", difficulty: "medium" },
      { id: "react-19", text: "How does Redux work with Redux Toolkit?", difficulty: "hard" },
      { id: "react-20", text: "How does Zustand work?", difficulty: "medium" },
      { id: "react-21", text: "How do you choose the right state management solution?", difficulty: "hard" },
      
      // Testing
      { id: "react-22", text: "How do you test React components?", difficulty: "medium" },
      { id: "react-23", text: "What are React testing best practices?", difficulty: "medium" },
      { id: "react-24", text: "How do you do E2E testing for React apps?", difficulty: "medium" },
      
      // Modern Features
      { id: "react-25", text: "What are React's concurrent features?", difficulty: "hard" },
      { id: "react-26", text: "What are React Server Components?", difficulty: "hard" },
      { id: "react-27", text: "How does Suspense work?", difficulty: "medium" },
      
      // Performance Optimization
      { id: "react-28", text: "How do you implement code splitting in React?", difficulty: "medium" },
      { id: "react-29", text: "How do you handle large lists efficiently?", difficulty: "hard" },
      { id: "react-30", text: "How do you optimize React bundle size?", difficulty: "medium" },
      
      // Patterns
      { id: "react-31", text: "What are Higher-Order Components?", difficulty: "medium" },
      { id: "react-32", text: "What are render props?", difficulty: "medium" },
      { id: "react-33", text: "What are compound components?", difficulty: "hard" },
      
      // Best Practices
      { id: "react-34", text: "What are React component design best practices?", difficulty: "medium" },
      { id: "react-35", text: "How do you handle state in React applications?", difficulty: "medium" },
      { id: "react-36", text: "How do you implement accessibility in React?", difficulty: "medium" },
      { id: "react-37", text: "How do you handle errors in React?", difficulty: "medium" },
      
      // Real-World Examples
      { id: "react-38", text: "How would you build a reusable product card component?", difficulty: "medium" },
      { id: "react-39", text: "How would you implement a search component with debouncing?", difficulty: "hard" },
      { id: "react-40", text: "How would you build a data table with sorting and filtering?", difficulty: "hard" },
      
      // Advanced - Architecture
      { id: "react-41", text: "How would you design a scalable React application architecture?", difficulty: "hard" },
      { id: "react-42", text: "How do you handle complex state in large React applications?", difficulty: "hard" },
      { id: "react-43", text: "How would you implement micro-frontends with React?", difficulty: "hard" },
      
      // Advanced - Performance
      { id: "react-44", text: "How would you optimize React performance for large applications?", difficulty: "hard" },
      { id: "react-45", text: "How do you handle React memory leaks?", difficulty: "hard" },
      { id: "react-46", text: "How would you implement virtual scrolling in React?", difficulty: "hard" },
      
      // Advanced - Testing
      { id: "react-47", text: "How do you test complex React components?", difficulty: "hard" },
      { id: "react-48", text: "How do you test React hooks?", difficulty: "hard" },
      { id: "react-49", text: "How do you test React applications with real APIs?", difficulty: "hard" },
      
      // Advanced - Modern React
      { id: "react-50", text: "How would you use React Server Components in production?", difficulty: "hard" },
      { id: "react-51", text: "How do you implement concurrent features in React?", difficulty: "hard" },
      { id: "react-52", text: "How would you migrate from class components to hooks?", difficulty: "medium" },
      
      // Advanced - Ecosystem
      { id: "react-53", text: "How do you integrate React with different backend technologies?", difficulty: "hard" },
      { id: "react-54", text: "How would you build a full-stack application with React?", difficulty: "hard" },
      { id: "react-55", text: "How do you handle real-time updates in React applications?", difficulty: "hard" },
      
      // Advanced - Security
      { id: "react-56", text: "How do you secure React applications?", difficulty: "hard" },
      { id: "react-57", text: "How do you handle authentication and authorization in React?", difficulty: "hard" },
      { id: "react-58", text: "How do you prevent XSS attacks in React?", difficulty: "medium" },
      
      // Advanced - Deployment
      { id: "react-59", text: "How do you deploy React applications to production?", difficulty: "medium" },
      { id: "react-60", text: "How do you handle CI/CD for React applications?", difficulty: "hard" }
    ]
  };
