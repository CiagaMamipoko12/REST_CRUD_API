import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { menusData } from './menus.data.js';

@Injectable()
export class MenusService {
    create(createMenuDto: CreateMenuDto) {
        const newMenu = {
            id: menusData.length + 1,
            ...createMenuDto,
        };

        menusData.push(newMenu);
        return newMenu;
    }

    findAll(shop?: string, maxPrice?: string) {
        let result = [...menusData];

        if (shop) {
            result = result.filter((menu) => menu.shop === shop);
        }

        if (maxPrice !== undefined) {
            const price = Number(maxPrice);

            if (!Number.isInteger(price) || price < 0) {
                throw new BadRequestException('maxPrice must be an integer >= 0');
            }

            result = result.filter((menu) => menu.price <= price);
        }

        return result;
    }

    findOne(id: number) {
        return menusData.find((menu) => menu.id === id);
    }

    update(id: number, updateMenuDto: UpdateMenuDto) {
        const menu = menusData.find((item) => item.id === id);

        if (!menu) {
            return null;
        }

        Object.assign(menu, updateMenuDto);
        return menu;
    }

    remove(id: number) {
        const index = menusData.findIndex((menu) => menu.id === id);

        if (index === -1) {
            return null;
        }

        return menusData.splice(index, 1);
    }

    search(q: string) {
        const keyword = q.toLowerCase();

        return menusData.filter(
            (menu) =>
                menu.name.toLowerCase().includes(keyword) ||
                menu.shop.toLowerCase().includes(keyword),
        );
    }
}