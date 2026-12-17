
import { useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';
import { DAFTAR_RESEP } from '@/data/DAFTAR_RESEP';
import KartuResep from '@/components/KartuResep';

export default function Beranda() {
  const [tersimpan, setTersimpan] = useState([]);
  const [kataKunci, setKataKunci] = useState('');
  const [kesulitanAktif, setKesulitanAktif] = useState('Semua');

  function ubahTersimpan(id) {
    if (tersimpan.includes(id)) {
      setTersimpan(tersimpan.filter((idTersimpan) => idTersimpan !== id));
    } else {
      setTersimpan([...tersimpan, id]);
    }
  }

  const kata = kataKunci.toLowerCase();
  const resepTampil = DAFTAR_RESEP.filter((resep) => {
    const cocokPencarian =
      resep.name.toLowerCase().includes(kata) ||
      resep.cuisine.toLowerCase().includes(kata);
    const cocokKesulitan =
      kesulitanAktif === 'Semua' || resep.difficulty === kesulitanAktif;

    return cocokPencarian && cocokKesulitan;
  });

  const daftarKesulitan = ['Semua', 'Easy', 'Medium'];

  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
        <Text style={styles.judul}>Temukan resep favoritmu</Text>

        <View style={styles.kotakCari}>
          <Ionicons name="search" size={20} color={WARNA.teksRedup} />
          <TextInput
            style={styles.inputCari}
            placeholder="Cari resep..."
            placeholderTextColor={WARNA.teksRedup}
            value={kataKunci}
            onChangeText={setKataKunci}
          />
          {kataKunci !== '' && (
            <Pressable onPress={() => setKataKunci('')} hitSlop={8}>
              <Ionicons name="close-circle" size={20} color={WARNA.teksRedup} />
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daftarKesulitan}
        >
          {daftarKesulitan.map((kesulitan) => {
            const aktif = kesulitanAktif === kesulitan;
            return (
              <Pressable
                key={kesulitan}
                style={[styles.tombolKesulitan, aktif && styles.tombolKesulitanAktif]}
                onPress={() => setKesulitanAktif(kesulitan)}
              >
                <Text
                  style={[
                    styles.teksKesulitan,
                    aktif && styles.teksKesulitanAktif,
                  ]}
                >
                  {kesulitan}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.jumlah}>{resepTampil.length} resep ditemukan</Text>
      </View>

      <FlatList
        data={resepTampil}
        keyExtractor={(resep) => resep.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.barisKolom}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => (
          <KartuResep
            resep={item}
            tersimpan={tersimpan.includes(item.id)}
            onTekanTersimpan={() => ubahTersimpan(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Ionicons name="search-outline" size={56} color={WARNA.garis} />
            <Text style={styles.judulKosong}>Resep tidak ditemukan</Text>
            <Text style={styles.teksKosong}>
              Coba kata kunci lain atau pilih tingkat kesulitan yang berbeda.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  kepala: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 4,
    marginBottom: 12,
  },
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
  },
  inputCari: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: WARNA.teks,
  },
  daftarKesulitan: {
    gap: 8,
    paddingTop: 12,
  },
  tombolKesulitan: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: WARNA.garis,
    backgroundColor: WARNA.kartu,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  tombolKesulitanAktif: {
    borderColor: WARNA.utama,
    backgroundColor: WARNA.utama,
  },
  teksKesulitan: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  teksKesulitanAktif: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
    marginTop: 12,
    marginBottom: 12,
  },
  isiDaftar: {
    paddingHorizontal: 16,
  },
  barisKolom: {
    justifyContent: 'space-between',
  },
  kosong: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 12,
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
    marginTop: 4,
  },
});