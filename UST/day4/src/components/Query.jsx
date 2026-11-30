
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const Query = () => {

  const getData = async () => {
    const res = await axios.get(
      "https://dummyjson.com/products"
    );

    return res.data.products;
  };

  const {data,isLoading,isError,error} = useQuery({
    queryKey: ["products"],
    queryFn: getData
  });

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
    return <h2>{error.message}</h2>;
  }

  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <img src={item.thumbnail} width="100" alt={item.title} />
          <p>Price: ${item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Query;
