/** Goes back through history when the parent is the previous entry (keeps scroll), otherwise navigates to it. */
export function useBack(parent: () => string) {
  const router = useRouter()
  return () => {
    const previous = router.options.history.state.back
    const target = parent()
    if (typeof previous === 'string' && previous.replace(/\/$/, '') === target) router.back()
    else router.push(target)
  }
}
