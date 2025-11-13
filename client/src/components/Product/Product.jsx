import { useState, useEffect } from "react";

const Product = ({ products, currentSlide}) => {
    const product = products[currentSlide];
    const [selectedColor, setSelectedColor] = useState(0);
    const [selectedSize, setSelectedSize] = useState(0);

    useEffect(() => {
        setSelectedColor(0);
        setSelectedSize(0);
    }, [currentSlide]);

    const handleBuyNow = async () => {
        const response = await fetch('http://localhost:4242/create-checkout-session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify({ priceId: product.priceId})
        });
        const data = await response.json();
        console.log(data);
        if (data.url) {
            window.location.href = data.url;
        } else {
            alert('Stripe session not created: ' + JSON.stringify(data));
        }
    }
    return (
        <section
            className="w-full h-screen text-black mt-12"
            style={{
                backgroundColor: "#f5f5f5",
                clipPath: "polygon(0 15%, 100% 0, 100% 100%, 0% 100%)",
            }}
        >
            <div className="flex items-center gap-7">
                <img 
                src={product.colors && product.colors[selectedColor]?.img ? product.colors[selectedColor].img : product.img} 
                alt={product.title} 
                className="w-[53%]" />
                <div className="grid gap-2 place-items-start px-6 pt-10">
                    <h2 className="text-7xl pb-15 uppercase font-bold font-display">{product.title}</h2>
                    <span className="font-display text-3xl font-medium pb-1">${product.price}</span>
                    <p className="text-[#808080] text-sm pb-2">{product.description}</p>
                    <div>
                        {product.colors && product.colors.map((color, idx) => (
                            <span 
                            key={idx}
                            className={`w-9 h-9 rounded-[5px] border border-transparent inline-block`}
                            style={{ 
                                backgroundColor: color.code,
                                marginRight: '8px'
                            }}
                            onClick={() => setSelectedColor(idx)}
                            ></span>
                        ))}
                    </div>
                    <div className="flex gap-7 mt-2">
                        {product.sizes && product.sizes.map((size, idx) => (
                            <span 
                            key={idx}
                            className={`px-5 py-1 border font-medium cursor-pointer
                                ${selectedSize === idx
                                    ? "bg-black text-white border-black"
                                    : "bg-white text-black border-black"
                                }`}
                                onClick={() => setSelectedSize(idx)}
                            >
                                {size}
                            </span>
                        ))}
                    </div>
                    <button className="flex items-center text-white bg-black border-gray-400 
                    text-lg uppercase px-4 py-1 mt-2 justify-self-end cursor-pointer hover:bg-white hover:text-black
                    transition-all duration-150 ease-linear shadow-xl"
                    onClick={handleBuyNow}>
                        {product.product}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Product;
