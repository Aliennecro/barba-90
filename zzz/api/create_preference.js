import mercadopago from "mercadopago";

mercadopago.configure({
  access_token: process.env.MP_ACCESS_TOKEN,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  try {
    const preference = await mercadopago.preferences.create({
      items: [
        {
          title: "Método Barba 90 Días",
          unit_price: 9650,
          quantity: 1,
        }
      ],
      back_urls: {
        success: "https://barba-90-ligs.vercel.app/success.html",
        failure: "https://barba-90-ligs.vercel.app/error.html",
        pending: "https://barba-90-ligs.vercel.app/pendiente.html"
      },
      auto_return: "approved"
    });

    res.status(200).json({ id: preference.body.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear preferencia" });
  }
}
