
interface GreetingProps {
  name: string;
}

export default function Greeting({ name }: GreetingProps) {
  return <div className="greeting-box">Hello, {name}!</div>;
}
