
export default  async function getProducts() { 
        
  const responce = await fetch(`https://ecommerce.routemisr.com/api/v1/products` ,{
    next :{revalidate:60},
  }
  );

  const { data } = await responce.json();
  console.log(data);

  return data;
}
