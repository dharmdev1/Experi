import React from 'react'



function Cards({ item })  { 
    
  return (
    <>
    <div className='mt-4 my-3 p-3'>
        <div className="flex gap-4 card bg-base-100 w-96 shadow-smtransform transition-transform duration-200 hover:scale-105">
     <figure className='border-1px'>
       <img
       src={item.image}
       alt="book" />
      </figure>
      <div className="card-body">
       <h2 className="card-title">
         {item.title}
         <div className="badge badge-secondary">{item.category}</div>
        </h2>
       <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
       <div className="card-actions justify-end">
         <div className="badge badge-outline">${item.price}</div>
         <div className="badge badge-outline hover:bg-pink-500 hover:text-white px-2 py-1 duration-300">Buy Now</div>
       </div>
    </div>
</div>
    </div>

    </>
    );
}

export default Cards;