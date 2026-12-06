export const Gallery = ({
  isLoading,
  isError,
  isPending,
}: {
  isLoading: boolean;
  isError: boolean;
  isPending: boolean;
}) => {
  if (isLoading) return <div className="loader"></div>;
  if (isError) return <div>There was an error loading the gallery</div>;
  if (isPending) return <div>No data has been set yet...</div>;

  const handleClick = () => {};

  return <div>THIS IS GALLERY</div>;
};
