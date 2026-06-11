export function useSessionUser() {
  return {
    id:
      import.meta.env.VITE_DEMO_USER_ID ??
      "11111111-1111-1111-1111-111111111111",
    name: "Prakruti Dangi",
    role: "owner"
  };
}