import { Injectable } from '@nestjs/common';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { equipmentsData } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
    create(createEquipmentDto: CreateEquipmentDto) {
        const newEquipment = {
            id: equipmentsData.length + 1,
            ...createEquipmentDto,
        };

        equipmentsData.push(newEquipment);

        return newEquipment;
    }

    findAll() {
        return equipmentsData;
    }

    findOne(id: number) {
        return equipmentsData.find((equipment) => equipment.id === id);
    }

    update(id: number, updateEquipmentDto: UpdateEquipmentDto) {
        const equipment = equipmentsData.find((item) => item.id === id);

        if (!equipment) {
            return null;
        }

        Object.assign(equipment, updateEquipmentDto);

        return equipment;
    }

    remove(id: number) {
        const index = equipmentsData.findIndex((item) => item.id === id);

        if (index === -1) {
            return null;
        }

        return equipmentsData.splice(index, 1);
    }
}