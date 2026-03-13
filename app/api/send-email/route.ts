import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const to = formData.get("to") as string;
    const files = formData.getAll("files") as File[];

    if (!to || !files || files.length === 0) {
      return NextResponse.json(
        { error: "이메일 주소와 파일이 필요합니다." },
        { status: 400 }
      );
    }

    // 이메일 주소 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(to)) {
      return NextResponse.json(
        { error: "유효하지 않은 이메일 주소입니다." },
        { status: 400 }
      );
    }

    // Resend API 키 확인
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      console.warn("RESEND_API_KEY 환경 변수가 설정되지 않았습니다.");
      return NextResponse.json(
        { 
          error: "이메일 전송 설정이 필요합니다. RESEND_API_KEY 환경 변수를 설정해주세요.",
          details: "프로젝트 루트에 .env.local 파일을 만들고 RESEND_API_KEY=your-api-key를 추가하세요."
        },
        { status: 500 }
      );
    }

    const resend = new Resend(resendApiKey);

    // 파일을 첨부 파일로 변환
    const attachments = await Promise.all(
      files.map(async (file) => {
        const arrayBuffer = await file.arrayBuffer();
        return {
          filename: file.name,
          content: Buffer.from(arrayBuffer),
        };
      })
    );

    // 이메일 전송
    const emailFrom = process.env.EMAIL_FROM || "onboarding@resend.dev";
    
    const { data, error } = await resend.emails.send({
      from: emailFrom,
      to: to,
      subject: `파일 전송 - ${files.length}개의 파일`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #1F8CE6;">파일 전송</h2>
          <p>${files.length}개의 파일이 전송되었습니다.</p>
          <ul>
            ${files.map((f) => `<li>${f.name} (${(f.size / 1024).toFixed(2)} KB)</li>`).join("")}
          </ul>
        </div>
      `,
      attachments: attachments,
    });

    if (error) {
      console.error("Resend API 오류:", error);
      return NextResponse.json(
        { 
          error: "이메일 전송 중 오류가 발생했습니다.",
          details: error.message || "알 수 없는 오류"
        },
        { status: 500 }
      );
    }

    const fileInfo = files.map((file) => ({
      name: file.name,
      size: file.size,
      type: file.type,
    }));

    console.log("이메일 전송 성공:", {
      to,
      fileCount: files.length,
      files: fileInfo,
      emailId: data?.id,
    });

    return NextResponse.json({
      success: true,
      message: `${files.length}개의 파일이 ${to}로 전송되었습니다.`,
      files: fileInfo,
    });
  } catch (error) {
    console.error("이메일 전송 오류:", error);
    return NextResponse.json(
      { 
        error: "이메일 전송 중 오류가 발생했습니다.",
        details: error instanceof Error ? error.message : "알 수 없는 오류"
      },
      { status: 500 }
    );
  }
}

