import { Injectable, OnModuleInit } from '@nestjs/common';
// غير السطر اللي تحت لهذا المسار
import { PrismaClient } from '';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }
}


@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) { }

  async register(data: any) {
    // 1. نشيك إذا الايميل مستخدم قبل هيك
    const userExists = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (userExists) {
      throw new BadRequestException('الايميل هاد مسجل عنا من قبل!');
    }

    // 2. تشفير الباسورد (Hashing)
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // 3. تخزين المستخدم الجديد
    return this.prisma.user.create({
      data: {
        username: data.username,
        email: data.email,
        password: hashedPassword,
        role: data.role || 'customer', // القيمة الافتراضية
      },
    });
  }
}