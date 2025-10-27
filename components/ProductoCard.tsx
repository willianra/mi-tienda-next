
import { Producto } from "@/app/generated/prisma/index";
import Image from "@/node_modules/next/image";
 import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { formatPrecio } from '../lib/utils';
 
 
export default function productoCard({producto}:{producto:Producto}) {
  return (
    <Card className="pt-o overflow-hidden">
        <div className="relative aspect-video">
            <Image 
            src={producto.imagen}
            alt={producto.nombre}
            fill
            sizes="(max-width:768px) 100vw,(max-width:1200px) 50vw,33vw"
            className="objet-cover"
            /> 
        </div>
        <CardHeader>
          <CardTitle>{producto.nombre}</CardTitle>
          <CardDescription>{producto.descripcion}</CardDescription>

        </CardHeader>
        <CardFooter>
          <p> {formatPrecio(producto.precio)}</p>
        </CardFooter>
            
    </Card>
  )
}
