import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const menu = await prisma.category.findMany({
      include: {
        items: {
          include: {
            ingredients: true
          }
        }
      }
    });
    return NextResponse.json(menu);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch menu' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const newItem = await prisma.menuItem.create({
      data: {
        name: data.name,
        price: data.price,
        description: data.description,
        image: data.image,
        spicyLevel: data.spicyLevel,
        categoryId: data.categoryId,
        ingredients: {
          create: data.ingredients.map((name: string) => ({ name }))
        }
      }
    });
    return NextResponse.json(newItem);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create item' }, { status: 500 });
  }
} 