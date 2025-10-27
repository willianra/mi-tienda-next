 import ProductoCard from '../components/ProductoCard';
import prisma from '@/prisma/prisma';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
 
type SearchParams= Promise<{[key:string]:string|string[]|undefined}>;

export default async function Home(props:{searchParams:SearchParams}){ 

  const searchParams=await props.searchParams;

  //cantidad de paginas
  const page = Number(searchParams.page)||1;
  //tamano de pagina
  const pageSize=3;
  //salto de pagina
  const skip=(page-1)*pageSize; 

  const [productos,total] = await Promise.all([ 
    prisma.producto.findMany({
    skip,
    take:pageSize
     }),
     prisma.producto.count()
    ]);
    const totalPage=Math.ceil(total/pageSize);
  return (
  <main className="container mx-auto p-4">
      
      <h1 className="text-3xl font-bold mb-6">home</h1>

   <p>monstrando productos{productos.length}</p>
   
      <div className="grid grid-cols-1 gap-4  md:grid-cols-2 lg:grid-cols-3">
       {productos.map((producto)=>(
        <ProductoCard producto={producto} key={producto.id}/>
       ))}
      </div>
      <Pagination className='mt-8'> 
      <PaginationContent>

          <PaginationItem>
             <PaginationPrevious href={`?page=${page-1}`}></PaginationPrevious>
          </PaginationItem>
        
          {
          Array.from({length:totalPage},(_,index)=>(
            <PaginationItem key={index}>
              <PaginationLink href={`?page=${index+1}`}
              className={page===index+1?"active":""}
              >{index+1}</PaginationLink>

            </PaginationItem> 

          ))}

           
          
        <PaginationItem>
             <PaginationNext href={`?page=${page+1}`}> </PaginationNext>
        </PaginationItem>

      </PaginationContent>

      </Pagination>
  </main>
  )

}