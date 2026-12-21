export type RequestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };

export function describeState<T>(state: RequestState<T>, render: (data: T) => string): string {
  switch (state.status) {
    case 'idle':
      return 'Введите запрос';
    case 'loading':
      return 'Загрузка…';
    case 'success':
      return render(state.data);
    case 'error':
      return `Ошибка: ${state.error}`;
    default: {
      const unreachable: never = state;
      return unreachable;
    }
  }
}
