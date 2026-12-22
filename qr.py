import qrcode
img = qrcode.make("https://get-aiims-by-preehb.netlify.app")
img.save("qr.png")