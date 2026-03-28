type Props = {
  text: string;
};

export function Button({ text }: Props) {
  return (
    <button className="bg-blue-500 text-white px-4 py-2 rounded">{text}</button>
  );
}
