import { Injectable, OnModuleInit } from '@nestjs/common';
import { Item } from './item.interface';
import { CreateItemDto } from './dto/create-item.dto';
import axios from 'axios';

@Injectable()
export class ItemsService implements OnModuleInit {
  private items: Item[] = [];

  async onModuleInit() {
    try {
      // 👉 Mets ici ton lien JSON (celui que tu as fourni)
      const url =
        'https://www.data.gouv.fr/fr/datasets/r/de399d53-0954-443f-a009-27c139868450';

      const response = await axios.get(url);
      const records = response.data;

      if (!Array.isArray(records)) {
        throw new Error('Format JSON inattendu');
      }

      // Conversion JSON → Items
      this.items = records.slice(0, 100).map((rec: any, index: number) => {
        const lat =
          parseFloat(rec.geo_point_2d?.lat) ||
          parseFloat(rec.latitude) ||
          0;
        const lon =
          parseFloat(rec.geo_point_2d?.lon) ||
          parseFloat(rec.longitude) ||
          0;

        return {
          id: index + 1,
          name: rec.nom_station || rec.localisation || `Borne #${index + 1}`,
          description: rec.adresse_station || rec.commune || 'Adresse inconnue',
          imageUrl:
            'https://upload.wikimedia.org/wikipedia/commons/3/3a/Electric_car_charging_icon.svg',
          latitude: lat,
          longitude: lon,
          isFavorite: false,
          // Champs spécifiques IRVE
          operateur: rec.amenageur || rec.nom_operateur || 'Inconnu',
          puissance: rec.puissance_nominale || 'N/A',
          accessibilite: rec.accessibilite_pmr || 'N/A',
          raccordement: rec.raccordement || 'Inconnu',
        };
      });


      //console.log('✅ Exemple borne IRVE :', this.items[0]);
    } catch (error) {
      console.error('❌ Erreur chargement dataset IRVE:', error.message);
      this.items = [];
    }
  }

  findAll(query?: string): Item[] {
    if (query) {
      return this.items.filter((i) =>
        i.name.toLowerCase().includes(query.toLowerCase()),
      );
    }
    return this.items;
  }

  findOne(id: number): Item | undefined {
    return this.items.find((item) => item.id === id);
  }

  create(dto: CreateItemDto): Item {
    const newItem: Item = {
      id: this.items.length + 1,
      ...dto,
      isFavorite: false,
    };
    this.items.push(newItem);
    return newItem;
  }

  updateFavorite(id: number, isFavorite: boolean): Item | undefined {
    const item = this.findOne(id);
    if (item) {
      item.isFavorite = isFavorite;
      return item;
    }
    return undefined;
  }
}
