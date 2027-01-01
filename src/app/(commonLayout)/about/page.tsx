export default async function AboutLayout(children: React.ReactNode) {
  await new Promise((resolve) => setTimeout(resolve, 4000));
  throw new Error('Something went wrong');
  return (
    <div>
      <h1>This is About page</h1>
    </div>
  );
}
