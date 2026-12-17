
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '../constants/warna';

export default function KartuResep({ resep, tersimpan, onTekanTersimpan }) {
  const totalWaktu = resep.prepTimeMinutes + resep.cookTimeMinutes;
  const mudah = resep.difficulty === 'Easy';

  return (
    <View style={styles.kartu}>
      <View style={styles.wadahGambar}>
        <Image
          source={{ uri: resep.image }}
          style={styles.gambar}
          resizeMode="cover"
        />
        <Pressable
          style={styles.tombolTersimpan}
          onPress={onTekanTersimpan}
          hitSlop={8}
        >
          <Ionicons
            name={tersimpan ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={tersimpan ? WARNA.utama : WARNA.teksRedup}
          />
        </Pressable>
      </View>

      <View style={styles.konten}>
        <Text style={styles.nama} numberOfLines={2}>
          {resep.name}
        </Text>

        <View style={styles.barisKeterangan}>
          <Text style={styles.keterangan} numberOfLines={1}>
            {resep.cuisine}
          </Text>
          <View
            style={[
              styles.labelKesulitan,
              mudah ? styles.labelMudah : styles.labelSedang,
            ]}
          >
            <Text
              style={[
                styles.teksKesulitan,
                mudah ? styles.teksMudah : styles.teksSedang,
              ]}
            >
              {resep.difficulty}
            </Text>
          </View>
        </View>

        <View style={styles.info}>
          <Ionicons
            name="time-outline"
            size={16}
            color={WARNA.teksRedup}
          />
          <Text style={styles.teksInfo}>
            {totalWaktu} menit
          </Text>
        </View>

        <View style={styles.rating}>
          <Ionicons name="star" size={16} color={WARNA.bintang} />
          <Text style={styles.teksRating}>{resep.rating.toFixed(1)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kartu: {
    width: '48%',
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  wadahGambar: {
    backgroundColor: WARNA.latarGambar,
  },
  gambar: {
    width: '100%',
    aspectRatio: 1.2,
  },
  tombolTersimpan: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: WARNA.kartu,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 1px 4px rgba(0, 0, 0, 0.12)',
  },
  konten: {
    padding: 10,
    gap: 6,
  },
  nama: {
    fontSize: 14,
    fontWeight: 'bold',
    color: WARNA.teks,
    lineHeight: 18,
    minHeight: 36,
  },
  barisKeterangan: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  keterangan: {
    fontSize: 12,
    color: WARNA.teksRedup,
    flexShrink: 1,
  },
  labelKesulitan: {
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  labelMudah: {
    backgroundColor: '#DCFCE7',
  },
  labelSedang: {
    backgroundColor: '#FEF3C7',
  },
  teksKesulitan: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  teksMudah: {
    color: '#166534',
  },
  teksSedang: {
    color: '#92400E',
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teksInfo: {
    fontSize: 12,
    color: WARNA.teksRedup,
    marginLeft: 5,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teksRating: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
});
