import axios from 'axios';
import * as cheerio from "cheerio";

function extractFirstNumber(value) {
    if (!value) return null;
    const match = value.replace(/\u00A0/g, ' ').match(/[\d,]+/);
    if (!match) return null;

    const parsed = Number(match[0].replace(/,/g, ''));
    return Number.isFinite(parsed) ? parsed : null;
}

export async function scraper(productURL) {
    const { data } = await axios.get(productURL, {
        timeout: 15000,
        headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36"
        }
    });

    const jumiaProductStructure = cheerio.load(data);

    // New scraped price.
    const p = jumiaProductStructure(".-fs24.-prxs").first().text().trim() || null;
    const discountedPrice = extractFirstNumber(p);

    // Scraped original price.
    const sop = jumiaProductStructure(".-tal.-gy5").first().text().trim() || null;
    const originalPrice = extractFirstNumber(sop);

    // Scraped discount label.
    const newDiscount = jumiaProductStructure(".bdg._dsct._sm").text().trim() || null;

    if (!Number.isFinite(discountedPrice)) {
        throw new Error('Discounted price not found in scraped page');
    }

    return { discountedPrice, newDiscount, originalPrice };
}