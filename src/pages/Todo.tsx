import Container from "@/components/ui/Container";
import TodoContainer from "@/components/ui/todo/TodoContainer";

export default function Todo() {
  return (
    <Container>
      <h1 className="text-center text-2xl font-medium my-10">My Todos</h1>
      <TodoContainer />
    </Container>
  );
}
