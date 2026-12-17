from django.http import HttpResponse
from django.utils.timezone import now
from products.models import Product
from mtumba.models import MtumbaShoe

FRONTEND_URL = "https://yourdomain.com"  # replace with real domain

def robots_txt(request):
    lines = [
        "User-agent: *",
        "Disallow: /admin/",
        "Disallow: /checkout/",
        "Disallow: /cart/",
        f"Sitemap: {FRONTEND_URL}/sitemap.xml",
    ]
    return HttpResponse("\n".join(lines), content_type="text/plain")

def sitemap_xml(request):
    urls = []

    static_paths = ["", "shop", "mtumba", "about"]
    for path in static_paths:
        urls.append(f"{FRONTEND_URL}/{path}")

    products = Product.objects.filter(is_active=True)
    for p in products:
        urls.append(f"{FRONTEND_URL}/product/{p.slug}")

    shoes = MtumbaShoe.objects.filter(is_sold=False)
    for s in shoes:
        urls.append(f"{FRONTEND_URL}/mtumba-shoe/{s.id}")

    xml_items = "\n".join(
        f"<url><loc>{u}</loc><lastmod>{now().date()}</lastmod></url>" for u in urls
    )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
        f"{xml_items}"
        "</urlset>"
    )
    return HttpResponse(xml, content_type="application/xml")